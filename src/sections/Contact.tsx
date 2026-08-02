import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Code2, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  const { email, phone } = portfolioData.contact;

  return (
    <section id="contact" className="py-16 md:py-24 relative bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Get In Touch" subtitle="Let's work together" />
        
        <div className="max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 md:p-12 rounded-3xl shadow-sm space-y-8"
          >
            <div className="text-center">
              <p className="text-brand-muted leading-relaxed text-lg">
                I'm currently looking for software engineering internship opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>
            
            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-brand-primary/10 flex items-center justify-center rounded-xl text-brand-primary">
                  <Mail size={20} />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <p className="text-sm text-brand-muted font-medium mb-1">Email</p>
                  <a href={`mailto:${email}`} className="text-brand-text hover:text-brand-primary transition-colors font-medium break-all sm:break-words text-lg">
                    {email}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-brand-primary/10 flex items-center justify-center rounded-xl text-brand-primary">
                  <Phone size={20} />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <p className="text-sm text-brand-muted font-medium mb-1">Phone</p>
                  <a href={`tel:${phone}`} className="text-brand-text hover:text-brand-primary transition-colors font-medium break-words text-lg">
                    {phone}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-brand-primary/10 flex items-center justify-center rounded-xl text-brand-primary">
                  <MapPin size={20} />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <p className="text-sm text-brand-muted font-medium mb-1">Location</p>
                  <span className="text-brand-text font-medium break-words text-lg">{portfolioData.contact.location}</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-brand-primary/10 flex items-center justify-center rounded-xl text-brand-primary">
                  <Briefcase size={20} />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <p className="text-sm text-brand-muted font-medium mb-1">LinkedIn</p>
                  <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-text hover:text-brand-primary transition-colors font-medium break-words text-lg">
                    Let's connect
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 bg-brand-primary/10 flex items-center justify-center rounded-xl text-brand-primary">
                  <Code2 size={20} />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <p className="text-sm text-brand-muted font-medium mb-1">GitHub</p>
                  <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="text-brand-text hover:text-brand-primary transition-colors font-medium break-words text-lg">
                    View my work
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
