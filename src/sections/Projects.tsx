import { motion } from 'framer-motion';
import { Code2, ExternalLink, CheckCircle2, Lightbulb, Activity, Rocket } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Featured Projects" subtitle="Some things I've built" />
        
        <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
          {portfolioData.projects.map((project: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden border-b border-brand-border">
                <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-brand-text mb-3 group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-6 space-y-4">
                  {project.status && (
                    <div>
                      <h4 className="text-sm font-semibold text-brand-text mb-2 flex items-center gap-1">
                        <Activity size={16} className="text-blue-500" /> Status
                      </h4>
                      <p className="text-sm text-brand-muted pl-5 border-l-2 border-brand-border py-1">
                        {project.status}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-semibold text-brand-text mb-2 flex items-center gap-1">
                      <CheckCircle2 size={16} className="text-brand-primary" /> Key Features
                    </h4>
                    <ul className="text-sm text-brand-muted space-y-1 pl-5 list-disc marker:text-brand-border">
                      {project.keyFeatures?.map((feature: string, i: number) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  {project.futureScope && (
                    <div>
                      <h4 className="text-sm font-semibold text-brand-text mb-2 flex items-center gap-1">
                        <Rocket size={16} className="text-purple-500" /> Future Scope
                      </h4>
                      <ul className="text-sm text-brand-muted space-y-1 pl-5 list-disc marker:text-brand-border">
                        {project.futureScope.map((scope: string, i: number) => (
                          <li key={i}>{scope}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-semibold text-brand-text mb-2 flex items-center gap-1">
                      <Lightbulb size={16} className="text-brand-accent" /> Challenges Solved
                    </h4>
                    {Array.isArray(project.challengesSolved) ? (
                      <ul className="text-sm text-brand-muted space-y-1 pl-5 list-disc marker:text-brand-border">
                        {project.challengesSolved.map((challenge: string, i: number) => (
                          <li key={i} className="mb-2">{challenge}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-brand-muted pl-5 border-l-2 border-brand-border py-1">
                        {project.challengesSolved}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.techStack.map((tech: string, i: number) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-brand-bg border border-brand-border text-brand-muted text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-brand-border mt-auto">
                  {project.github && (
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-muted hover:text-brand-text transition-colors flex items-center gap-2 text-sm font-medium"
                    >
                      <Code2 size={18} /> Code
                    </a>
                  )}
                  {project.liveDemo && (
                    <a 
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-primary hover:text-brand-accent transition-colors flex items-center gap-2 text-sm font-medium ml-auto"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
