import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import * as Icons from 'lucide-react';

export function Skills() {
  // Group skills by category
  const groupedSkills = portfolioData.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof portfolioData.skills>);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Technical Skills" subtitle="Technologies I work with" />
        
        <div className="max-w-6xl mx-auto space-y-16">
          {Object.entries(groupedSkills).map(([category, skills], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-6 text-brand-text border-b border-brand-border pb-2 inline-block">
                {category}
              </h3>
              
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6"
              >
                {skills.map((skill, index) => {
                  // @ts-ignore
                  const Icon = Icons[skill.icon] || Icons.Terminal;
                  
                  return (
                    <motion.div
                      key={index}
                      variants={item}
                      whileHover={{ y: -4 }}
                      className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-4 group hover:border-brand-primary/50 hover:shadow-md transition-all duration-300"
                    >
                      <div className="p-3 bg-brand-bg rounded-xl group-hover:bg-brand-primary/10 group-hover:text-brand-primary text-brand-muted transition-colors">
                        <Icon size={28} />
                      </div>
                      <span className="font-medium text-brand-text transition-colors">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
