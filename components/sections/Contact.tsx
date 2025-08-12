'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900/30 dark:via-slate-800/20 dark:to-indigo-950/10 transition-all duration-500" />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-8 font-serif text-slate-800 dark:text-slate-100">
            Let's Connect
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-12 text-center max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting
            projects, and innovative ideas. Let's create something amazing
            together.
          </p>
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-4 max-w-md w-full"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-start glow-on-hover border-slate-300 dark:border-slate-600 bg-transparent"
                onClick={() =>
                  window.open('mailto:fiqryazaria@gmail.com', '_blank')
                }
              >
                <Mail className="h-5 w-5 mr-3" />
                fiqryazaria@gmail.com
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-start glow-on-hover border-slate-300 dark:border-slate-600 bg-transparent"
                onClick={() =>
                  window.open(
                    'https://www.linkedin.com/in/fiqryazaria/',
                    '_blank'
                  )
                }
              >
                <Linkedin className="h-5 w-5 mr-3" />
                LinkedIn Profile
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
