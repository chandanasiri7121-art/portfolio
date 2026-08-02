import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Certifications() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="certifications" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Certifications" subtitle="Professional credentials and courses" />
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {portfolioData.certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={item}
                className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:border-brand-primary/50 hover:shadow-sm transition-all"
              >
                <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg shrink-0 mt-1">
                  <Award size={20} />
                </div>
                <div className="flex flex-col">
                  <p className="text-brand-text font-medium leading-relaxed">
                    {cert.name}
                  </p>
                  {cert.issuer && (
                    <span className="text-sm text-brand-muted mt-1">{cert.issuer}</span>
                  )}
                  {cert.link && (
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sm text-brand-primary hover:text-brand-accent transition-colors mt-3 flex items-center gap-1 font-medium"
                    >
                      View Certificate <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
