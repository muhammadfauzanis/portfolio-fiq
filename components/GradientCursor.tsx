'use client';

import { useEffect, useRef, useCallback } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

interface GradientCursorProps {
  isDarkMode: boolean;
}

export default function GradientCursor({ isDarkMode }: GradientCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef<MousePosition>({ x: 0, y: 0 });
  const targetPos = useRef<MousePosition>({ x: 0, y: 0 });
  const animationId = useRef<number>();
  const hueShift = useRef<number>(0);
  const gradientCache = useRef<CanvasGradient | null>(null);
  const lastGradientPos = useRef<MousePosition>({ x: -1, y: -1 });
  const isInitialized = useRef<boolean>(false);

  const darkModeColors = [
    '#6366F1', // Softer indigo
    '#8B5CF6', // Purple
    '#A855F7', // Light purple
  ];

  const lightModeColors = [
    '#4F46E5', // Indigo
    '#7C3AED', // Violet
    '#2563EB', // Blue
  ];

  const currentColors = isDarkMode ? darkModeColors : lightModeColors;

  const lerp = (start: number, end: number, factor: number): number => {
    return start + (end - start) * factor;
  };

  const hexToHsl = (hex: string) => {
    const r = Number.parseInt(hex.slice(1, 3), 16) / 255;
    const g = Number.parseInt(hex.slice(3, 5), 16) / 255;
    const b = Number.parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0,
      s = 0,
      l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
  };

  const getInterpolatedColor = useCallback(
    (time: number) => {
      const hueShiftPerSecond = 3;
      hueShift.current =
        ((time * hueShiftPerSecond) / 1000) % (currentColors.length * 180);

      const colorIndex =
        Math.floor(hueShift.current / 180) % currentColors.length;
      const nextColorIndex = (colorIndex + 1) % currentColors.length;
      const factor = (hueShift.current % 180) / 180;

      const currentColor = hexToHsl(currentColors[colorIndex]);
      const nextColor = hexToHsl(currentColors[nextColorIndex]);

      const h = lerp(currentColor.h, nextColor.h, factor);
      const s = lerp(currentColor.s, nextColor.s, factor);
      const l = lerp(currentColor.l, nextColor.l, factor);

      return `hsl(${h}, ${s}%, ${l}%)`;
    },
    [currentColors]
  );

  const createGradient = useCallback(
    (ctx: CanvasRenderingContext2D, x: number, y: number, time: number) => {
      const posChanged =
        Math.abs(x - lastGradientPos.current.x) > 5 ||
        Math.abs(y - lastGradientPos.current.y) > 5;

      if (!gradientCache.current || posChanged) {
        const radius = 250 * (window.devicePixelRatio || 1);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);

        const centerColor = getInterpolatedColor(time);
        const midColor = getInterpolatedColor(time + 300);
        const edgeColor = getInterpolatedColor(time + 600);

        const centerOpacity = isDarkMode ? 0.15 : 0.25;
        const midOpacity = isDarkMode ? 0.1 : 0.18;
        const edgeOpacity = isDarkMode ? 0.05 : 0.08;

        gradient.addColorStop(
          0,
          centerColor.replace(')', `, ${centerOpacity})`).replace('hsl', 'hsla')
        );
        gradient.addColorStop(
          0.4,
          midColor.replace(')', `, ${midOpacity})`).replace('hsl', 'hsla')
        );
        gradient.addColorStop(
          0.7,
          edgeColor.replace(')', `, ${edgeOpacity})`).replace('hsl', 'hsla')
        );
        gradient.addColorStop(1, 'transparent');

        gradientCache.current = gradient;
        lastGradientPos.current = { x, y };
      }

      return gradientCache.current;
    },
    [getInterpolatedColor, isDarkMode]
  );

  const drawGradient = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      canvas: HTMLCanvasElement,
      time: number
    ) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = createGradient(
        ctx,
        mousePos.current.x,
        mousePos.current.y,
        time
      );

      ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },
    [createGradient]
  );

  const animate = useCallback(
    (currentTime: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const lerpFactor = 0.12;
      mousePos.current.x = lerp(
        mousePos.current.x,
        targetPos.current.x,
        lerpFactor
      );
      mousePos.current.y = lerp(
        mousePos.current.y,
        targetPos.current.y,
        lerpFactor
      );

      drawGradient(ctx, canvas, currentTime);
      animationId.current = requestAnimationFrame(animate);
    },
    [drawGradient]
  );

  const handleMouseMove = useCallback((e: MouseEvent) => {
    targetPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
    }

    gradientCache.current = null;
  }, []);

  const initializeCursor = useCallback(() => {
    if (isInitialized.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    if (isMobile) return;

    handleResize();

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    targetPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    mousePos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    animationId.current = requestAnimationFrame(animate);
    isInitialized.current = true;
  }, [handleMouseMove, handleResize, animate]);

  useEffect(() => {
    const timer = setTimeout(initializeCursor, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
      isInitialized.current = false;
    };
  }, [initializeCursor]);

  useEffect(() => {
    gradientCache.current = null;
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
