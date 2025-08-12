'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Experience as ExperienceType } from '@/lib/data';

interface ExperienceProps {
  experiences: ExperienceType[];
}

const Experience = ({ experiences }: ExperienceProps) => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-16 font-serif text-slate-800 dark:text-slate-100">
            Experience
          </h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-indigo-500"></div>
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative pl-12"
                >
                  <motion.div
                    className={`absolute left-2 w-4 h-4 rounded-full -translate-x-1/2 ${
                      exp.current
                        ? 'bg-blue-500 shadow-lg shadow-blue-500/50'
                        : 'bg-slate-400 dark:bg-slate-500'
                    }`}
                    whileHover={{ scale: 1.2 }}
                  />
                  <Card className="p-6 card-hover border-slate-200/50 dark:border-slate-700/50 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                    <CardContent className="p-0">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold font-serif text-slate-800 dark:text-slate-100">
                          {exp.title}
                        </h3>
                        <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                        {exp.company}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
