import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Work Experience" subtitle="My professional journey" />
        
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-brand-border" />
          
          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-4.5px] md:left-[27.5px] top-1 w-2.5 h-2.5 rounded-full bg-brand-primary ring-4 ring-brand-bg" />
                
                <div className="glass-card p-6 md:p-8 rounded-2xl hover:border-brand-primary/30 transition-colors shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-brand-text flex items-center gap-2">
                        <Briefcase size={20} className="text-brand-primary" />
                        {exp.role}
                      </h3>
                      <p className="text-brand-muted font-medium text-lg">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary font-medium text-sm rounded-full w-fit">
                      {exp.duration}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 text-brand-muted text-sm md:text-base mt-6 mb-6">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-brand-primary mt-1.5">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-brand-border">
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-brand-bg text-brand-muted text-xs rounded-md border border-brand-border">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
