import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Resume() {
  const { url, downloadUrl } = portfolioData.resume;

  return (
    <section id="resume" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Resume" subtitle="My professional summary in one page" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full glass-card rounded-2xl overflow-hidden shadow-xl mb-8 border border-brand-border"
          >
            <div className="bg-brand-card border-b border-brand-border p-4 flex justify-between items-center">
              <div className="flex items-center gap-2 text-brand-text font-medium">
                <FileText size={20} className="text-brand-primary" />
                Resume Preview
              </div>
            </div>
            {/* Aspect ratio container for iframe */}
            <div className="relative w-full h-[600px] bg-slate-100 dark:bg-slate-800">
              <iframe
                src={url}
                className="w-full h-full border-none"
                title="Resume Preview"
              />
            </div>
          </motion.div>
          
          <motion.a
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            href={downloadUrl}
            download="Resume.pdf"
            className="flex items-center gap-2 px-8 py-4 bg-brand-primary hover:bg-brand-accent text-white font-semibold rounded-full transition-colors shadow-lg shadow-brand-primary/20"
          >
            <Download size={20} /> Download Resume
          </motion.a>
        </div>
      </div>
    </section>
  );
}
