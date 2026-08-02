import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  const { summary, careerObjective } = portfolioData.about;

  return (
    <section id="about" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="About Me" subtitle="Get to know me better" />
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-sm"
          >
            {/* Decorative gradient blur inside card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px]" />
            
            <div className="relative z-10 space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-brand-text">Professional Summary</h3>
                <p className="text-brand-muted leading-relaxed text-lg">
                  {summary}
                </p>
              </div>
              
              <div className="h-px w-full bg-brand-border" />
              
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-brand-text">Career Objective</h3>
                <p className="text-brand-muted leading-relaxed text-lg">
                  {careerObjective}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
