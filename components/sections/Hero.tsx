'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Linkedin } from 'lucide-react';
import { useRef } from 'react';

interface HeroProps {
  onDownloadResume: () => void;
}

const Hero = ({ onDownloadResume }: HeroProps) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.section
      ref={heroRef}
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="w-56 h-56 mx-auto mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 dark:from-blue-300 dark:via-indigo-400 dark:to-purple-400 rounded-full blur-xl opacity-40 animate-pulse" />
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-2xl z-10">
                <Image
                  src="/foto.jpeg" // Pastikan file ini ada di folder /public
                  alt="Profile"
                  layout="fill"
                  objectFit="cover"
                  className="transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>
          <motion.h1
            className="text-5xl sm:text-6xl font-bold mb-4 font-serif bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 dark:from-slate-50 dark:via-slate-200 dark:to-slate-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Muhammad Fiqry Azaria
          </motion.h1>
          <motion.p
            className="text-xl text-slate-600 dark:text-slate-300 mb-2 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Finance & Project Management
          </motion.p>
          <motion.p
            className="text-lg text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Fresh graduate in Sharia Financial Management with a solid
            understanding of financial management principles and data analysis.
          </motion.p>
          <motion.div className="flex flex-wrap gap-4 justify-center">
            <Button
              className="bg-slate-800 hover:bg-slate-700 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 glow-on-hover px-8 py-3 text-lg font-medium"
              onClick={onDownloadResume}
            >
              View Resume
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="glow-on-hover p-3 bg-transparent"
              onClick={() =>
                window.open(
                  'https://www.linkedin.com/in/fiqryazaria/',
                  '_blank'
                )
              }
            >
              <Linkedin className="h-5 w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
