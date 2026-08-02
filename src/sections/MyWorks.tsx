import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function MyWorks() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="my-works" className="py-16 md:py-24 relative bg-brand-card">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="My Works" subtitle="A visual showcase of my projects" />
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-12 max-w-4xl mx-auto"
        >
          {portfolioData.myWorks?.map((work, index) => (
            <motion.div 
              variants={item}
              key={index}
              className="glass-card rounded-2xl overflow-hidden group shadow-sm hover:shadow-lg transition-all duration-300 border border-brand-border"
            >
              <div className="relative aspect-video overflow-hidden bg-brand-bg/50">
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    // Fallback to a placeholder if the user hasn't dropped the images yet
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600`;
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
