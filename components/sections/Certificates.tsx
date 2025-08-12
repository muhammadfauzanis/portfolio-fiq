'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Certificate as CertificateType } from '@/lib/data';

// 1. Definisikan props di sini untuk menerima onCardClick
interface CertificatesProps {
  certificates: CertificateType[];
  onCardClick: (imageUrl: string) => void;
}

const Certificates = ({ certificates, onCardClick }: CertificatesProps) => {
  return (
    <section id="certificate" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-16 font-serif text-slate-800 dark:text-slate-100">
            Certificates & Courses
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                onClick={() => onCardClick(cert.image)} // 2. Terapkan fungsi onClick
                className="cursor-pointer" // 3. Tambahkan kursor pointer
              >
                <Card className="h-full card-hover border-slate-200/50 dark:border-slate-700/50 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm overflow-hidden group">
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={cert.image || '/placeholder.svg'}
                      alt={cert.title}
                      layout="fill"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {cert.credentialUrl && cert.credentialUrl !== '#' && (
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button
                          variant="secondary"
                          size="icon"
                          asChild
                          className="h-8 w-8 bg-white/90 hover:bg-white"
                          onClick={(e) => e.stopPropagation()} // Mencegah modal terbuka saat tombol ini diklik
                        >
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4 text-slate-700" />
                          </a>
                        </Button>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-3">
                      <h3 className="text-xl font-semibold font-serif text-slate-800 dark:text-slate-100 mb-1">
                        {cert.title}
                      </h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">
                        {cert.issuer}
                      </p>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                      {cert.date}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
