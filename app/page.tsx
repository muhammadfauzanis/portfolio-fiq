'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import data
import { experiences, certificates, skills } from '@/lib/data';

// Import komponen-komponen baru
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Certificates from '@/components/sections/Certificates';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

import GradientCursor from '@/components/GradientCursor';
import FinancialPattern from '@/components/FinancialPattern';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true); // Default theme: dark
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const isDark = !darkMode;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Muhammad Fiqry Azaria-resume.pdf';
    link.download = 'Muhammad Fiqry Azaria-resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openCertModal = (imageUrl: string) => setSelectedCert(imageUrl);
  const closeCertModal = () => setSelectedCert(null);

  return (
    <div
      className={`min-h-screen transition-all duration-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white`}
    >
      <FinancialPattern isDarkMode={darkMode} />
      <GradientCursor isDarkMode={darkMode} />

      <div className="relative">
        <motion.nav
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[60] backdrop-blur-2xl rounded-full border shadow-2xl transition-all duration-700 navbar-pulse supports-[backdrop-filter]:bg-background/60"
          style={{
            background: darkMode
              ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.85) 50%, rgba(51, 65, 85, 0.9) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.85) 50%, rgba(241, 249, 251, 0.9) 100%)',
            borderColor: darkMode
              ? 'rgba(71, 85, 105, 0.4)'
              : 'rgba(148, 163, 184, 0.3)',
            boxShadow: darkMode
              ? '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(71, 85, 105, 0.2), inset 0 1px 0 rgba(148, 163, 184, 0.1)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(148, 163, 184, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
          }}
        >
          <div className="flex items-center justify-between px-6 py-3">
            <div className="font-bold text-lg font-serif text-slate-700 dark:text-slate-200 mr-8">
              Portfolio
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {['about', 'experience', 'certificate', 'skills', 'contact'].map(
                (section) => (
                  <motion.button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="relative inline-flex items-center gap-2 px-4 py-2 border-b-2 border-transparent rounded-full font-medium text-sm capitalize transition-[color,opacity,transform] duration-300 will-change-transform min-h-[36px] after:absolute after:left-1/2 after:bottom-1 after:h-[2px] after:w-0 after:bg-current after:content-[''] after:transition-all after:duration-300 after:transform after:-translate-x-1/2 hover:after:w-3/4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    <span className="relative z-10 transition-colors duration-300">
                      {section === 'certificate' ? 'Certificates' : section}
                    </span>
                  </motion.button>
                )
              )}

              <div className="w-px h-6 bg-slate-300 dark:bg-slate-600 mx-3 opacity-40 transition-opacity duration-300 hover:opacity-60" />

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2, type: 'spring', stiffness: 300 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleDarkMode}
                  className="rounded-full h-10 w-10 relative overflow-hidden group transition-all duration-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <motion.div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 dark:from-blue-400 dark:via-indigo-500 dark:to-purple-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                  <motion.div
                    animate={{ rotate: darkMode ? 180 : 0 }}
                    transition={{
                      duration: 0.5,
                      type: 'spring',
                      stiffness: 200,
                    }}
                  >
                    {darkMode ? (
                      <Sun className="h-5 w-5 relative z-10" />
                    ) : (
                      <Moon className="h-5 w-5 relative z-10" />
                    )}
                  </motion.div>
                </Button>
              </motion.div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full h-8 w-8"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.3, type: 'spring' }}
              className="md:hidden absolute top-full left-0 right-0 mt-2 backdrop-blur-2xl rounded-2xl border shadow-2xl p-4"
              style={{
                background: darkMode
                  ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)'
                  : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.9) 100%)',
                borderColor: darkMode
                  ? 'rgba(71, 85, 105, 0.3)'
                  : 'rgba(148, 163, 184, 0.2)',
              }}
            >
              <div className="flex flex-col space-y-1">
                {[
                  'about',
                  'experience',
                  'certificate',
                  'skills',
                  'contact',
                ].map((section, index) => (
                  <motion.button
                    key={section}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(section)}
                    className="text-left py-3 px-4 rounded-xl font-medium capitalize transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-indigo-500/10 dark:hover:from-blue-400/10 dark:hover:to-indigo-400/10"
                  >
                    {section === 'certificate' ? 'Certificates' : section}
                  </motion.button>
                ))}
                <div className="border-t border-slate-200 dark:border-slate-700 my-2 transition-colors duration-300"></div>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  onClick={toggleDarkMode}
                  className="text-left py-3 px-4 rounded-xl font-medium flex items-center space-x-2 transition-all duration-300 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 dark:hover:from-blue-400/10 dark:hover:to-indigo-400/10"
                >
                  <motion.div
                    animate={{ rotate: darkMode ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {darkMode ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                  </motion.div>
                  <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.nav>

        <main className="relative z-20">
          <Hero onDownloadResume={handleDownloadResume} />
          <About />
          <Experience experiences={experiences} />
          <Certificates
            certificates={certificates}
            onCardClick={openCertModal}
          />
          <Skills skills={skills} />
          <Contact />
        </main>

        <footer className="relative z-20 py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-200/50 dark:border-slate-700/50 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-slate-600 dark:text-slate-300">
              © 2025 Muhammad Fiqry Azaria. All rights reserved.
            </p>
          </div>
        </footer>

        {/* Modal untuk menampilkan sertifikat */}
        {selectedCert && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4"
            onClick={closeCertModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh]"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedCert}
                alt="Certificate Preview"
                layout="responsive"
                width={1200}
                height={800}
                objectFit="contain"
              />
              <Button
                onClick={closeCertModal}
                className="absolute top-2 right-2 rounded-full"
                size="icon"
                variant="destructive"
              >
                <X className="w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
