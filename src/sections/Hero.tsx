import { motion } from 'framer-motion';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { name, role, title, introduction, resumeLink } = portfolioData.hero;

  return (
    <section id="hero" className="min-h-screen flex items-center relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-brand-bg">
      {/* Subtle Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-[128px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full border border-brand-border bg-brand-card text-brand-primary text-sm font-medium mb-6 shadow-sm"
          >
            {role}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-brand-text"
          >
            Hi, I'm {name}
            <br />
            <span className="text-brand-muted">{title}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-muted mb-10 max-w-2xl leading-relaxed"
          >
            {introduction}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 bg-brand-primary text-white font-semibold rounded-full hover:bg-brand-accent transition-colors shadow-md shadow-brand-primary/20"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a
              href={resumeLink}
              className="flex items-center gap-2 px-6 py-3 bg-brand-card border border-brand-border hover:border-brand-primary text-brand-text font-medium rounded-full transition-colors shadow-sm"
            >
              <Download size={18} /> Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 bg-transparent border border-brand-muted hover:border-brand-text text-brand-muted hover:text-brand-text font-medium rounded-full transition-colors"
            >
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
