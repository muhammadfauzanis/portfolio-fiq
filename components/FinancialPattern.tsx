"use client"

import { useEffect, useRef } from "react"

interface FinancialPatternProps {
  isDarkMode: boolean
}

export default function FinancialPattern({ isDarkMode }: FinancialPatternProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const financialIcons = [
    // Bank icon
    "M12 2L2 7v10c0 5.55 3.84 10 9 11 5.16-1 9-5.45 9-11V7l-10-5z",
    // Chart icon
    "M3 3v18h18M9 17V9m4 8V6m4 11v-4",
    // Dollar icon
    "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    // Calculator icon
    "M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4zm2 4h12v2H6V6zm0 4h3v3H6v-3zm5 0h3v3h-3v-3zm5 0h3v3h-3v-3z",
    // Coin icon
    "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    // Report icon
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z",
    // Money bag icon
    "M9 7c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v1h2c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2v-8c0-1.1.9-2 2-2h2V7z",
    // Trending up icon
    "M3 17l6-6 4 4 8-8M21 7h-4v4",
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawPattern = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const iconSize = 40
      const spacing = 140 // More generous spacing for elegance
      const opacity = 0.04 // Reduced opacity as requested

      ctx.strokeStyle = isDarkMode ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`
      ctx.lineWidth = 1.2 // Slightly thinner lines for more elegance
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      for (let x = spacing / 2; x < canvas.width + spacing; x += spacing) {
        for (let y = spacing / 2; y < canvas.height + spacing; y += spacing) {
          const iconIndex = Math.floor(Math.random() * financialIcons.length)
          const offsetX = (Math.random() - 0.5) * 60 // Increased randomness
          const offsetY = (Math.random() - 0.5) * 60
          const rotation = (Math.random() - 0.5) * 0.3 // Subtle rotation

          ctx.save()
          ctx.translate(x + offsetX, y + offsetY)
          ctx.rotate(rotation)
          ctx.scale(iconSize / 24, iconSize / 24)

          ctx.beginPath()
          switch (iconIndex) {
            case 0: // Bank - more architectural
              ctx.rect(-10, -4, 20, 8)
              ctx.moveTo(-8, -4)
              ctx.lineTo(-8, 4)
              ctx.moveTo(-4, -4)
              ctx.lineTo(-4, 4)
              ctx.moveTo(0, -4)
              ctx.lineTo(0, 4)
              ctx.moveTo(4, -4)
              ctx.lineTo(4, 4)
              ctx.moveTo(8, -4)
              ctx.lineTo(8, 4)
              // Roof
              ctx.moveTo(-10, -4)
              ctx.lineTo(0, -8)
              ctx.lineTo(10, -4)
              break
            case 1: // Chart - smoother curve
              ctx.moveTo(-10, 6)
              ctx.bezierCurveTo(-6, 4, -2, 0, 2, -2)
              ctx.bezierCurveTo(6, -4, 8, -6, 10, -8)
              // Add dots at data points
              ctx.moveTo(-8, 5)
              ctx.arc(-8, 5, 1, 0, Math.PI * 2)
              ctx.moveTo(0, -1)
              ctx.arc(0, -1, 1, 0, Math.PI * 2)
              ctx.moveTo(8, -7)
              ctx.arc(8, -7, 1, 0, Math.PI * 2)
              break
            case 2: // Dollar - more elegant
              ctx.moveTo(0, -10)
              ctx.lineTo(0, 10)
              // S curve
              ctx.moveTo(-6, -6)
              ctx.bezierCurveTo(-6, -8, -3, -8, 0, -8)
              ctx.bezierCurveTo(3, -8, 6, -8, 6, -5)
              ctx.bezierCurveTo(6, -2, 3, -2, 0, -2)
              ctx.bezierCurveTo(-3, -2, -6, -2, -6, 1)
              ctx.bezierCurveTo(-6, 4, -3, 4, 0, 4)
              ctx.bezierCurveTo(3, 4, 6, 4, 6, 7)
              break
            case 3: // Calculator - cleaner design
              ctx.roundRect(-8, -10, 16, 20, 2)
              ctx.roundRect(-6, -8, 12, 4, 1)
              // Buttons
              for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 3; col++) {
                  ctx.roundRect(-4 + col * 3, -2 + row * 3, 2, 2, 0.5)
                }
              }
              break
            case 4: // Coin - with inner detail
              ctx.arc(0, 0, 8, 0, Math.PI * 2)
              ctx.arc(0, 0, 5, 0, Math.PI * 2)
              // Dollar sign inside
              ctx.moveTo(0, -3)
              ctx.lineTo(0, 3)
              ctx.moveTo(-2, -1)
              ctx.bezierCurveTo(-2, -2, -1, -2, 0, -2)
              ctx.bezierCurveTo(1, -2, 2, -2, 2, -1)
              ctx.bezierCurveTo(2, 0, 1, 0, 0, 0)
              ctx.bezierCurveTo(-1, 0, -2, 0, -2, 1)
              break
            case 5: // Report - with lines
              ctx.roundRect(-6, -10, 12, 20, 1)
              ctx.moveTo(-4, -6)
              ctx.lineTo(4, -6)
              ctx.moveTo(-4, -2)
              ctx.lineTo(4, -2)
              ctx.moveTo(-4, 2)
              ctx.lineTo(4, 2)
              ctx.moveTo(-4, 6)
              ctx.lineTo(2, 6)
              break
            case 6: // Money bag
              ctx.arc(0, 2, 6, 0, Math.PI * 2)
              ctx.moveTo(-3, -4)
              ctx.bezierCurveTo(-3, -6, -1, -8, 1, -8)
              ctx.bezierCurveTo(3, -8, 3, -6, 3, -4)
              ctx.lineTo(6, 2)
              ctx.lineTo(-6, 2)
              ctx.closePath()
              // Dollar sign
              ctx.moveTo(0, 0)
              ctx.lineTo(0, 4)
              break
            case 7: // Trending up
              ctx.moveTo(-8, 4)
              ctx.lineTo(-2, -2)
              ctx.lineTo(2, 2)
              ctx.lineTo(8, -4)
              // Arrow
              ctx.moveTo(6, -4)
              ctx.lineTo(8, -4)
              ctx.lineTo(8, -2)
              break
          }
          ctx.stroke()
          ctx.restore()
        }
      }
    }

    resizeCanvas()
    drawPattern()

    const handleResize = () => {
      resizeCanvas()
      drawPattern()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [isDarkMode])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }} />
}
