import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Education" subtitle="My academic background" />
        
        <div className="max-w-3xl mx-auto space-y-8">
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:border-brand-primary/50 transition-colors shadow-sm"
            >
              <div className="absolute -right-10 -top-10 text-brand-border/50 group-hover:text-brand-primary/10 transition-colors transform rotate-12">
                <GraduationCap size={160} />
              </div>
              
              <div className="relative z-10 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-brand-text mb-2">{edu.degree}</h3>
                  <p className="text-xl text-brand-primary font-medium mb-2">{edu.institution}</p>
                  <p className="text-brand-muted font-medium">{edu.grade}</p>
                </div>
                
                <div className="md:text-right shrink-0">
                  <span className="inline-block whitespace-nowrap w-fit px-4 py-1 bg-brand-bg border border-brand-border text-brand-muted rounded-full text-sm font-medium">
                    {edu.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
