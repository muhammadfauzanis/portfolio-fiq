'use client';

import { motion } from 'framer-motion';

const About = () => {
  return (
    // Hapus <div className="absolute inset-0 ... " /> dari sini
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-16 font-serif text-slate-800 dark:text-slate-100">
            About Me
          </h2>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              Fresh graduate in Sharia Financial Management with a solid
              understanding of financial management principles and data
              analysis. Experienced in handling projects from planning to
              evaluation, with proven ability to work collaboratively across
              teams to achieve objectives on time.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Proficient in Google Workspace, Microsoft Excel, and Google Ads.
              Eager to build a professional career in finance, business
              analysis, and project management.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
