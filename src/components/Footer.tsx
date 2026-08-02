import { portfolioData } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-brand-border bg-brand-card py-12">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-brand-muted text-sm font-medium">
            &copy; {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-6">
          <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-text transition-colors font-medium text-sm">
            GitHub
          </a>
          <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-text transition-colors font-medium text-sm">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
