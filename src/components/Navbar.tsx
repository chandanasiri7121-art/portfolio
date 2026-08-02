import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'My Works', href: '/my-works' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Resume', href: '/#resume' },
  { name: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Only check hash links if we are on the homepage
      if (location.pathname === '/') {
        const hashLinks = navLinks.filter(link => link.href.startsWith('/#'));
        const sections = hashLinks.map(link => link.href.substring(2));
        
        let current = '';
        // Better scroll spy threshold (checking middle of screen)
        const scrollPosition = window.scrollY + window.innerHeight / 3;
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + window.scrollY;
            if (scrollPosition >= elementTop) {
              current = section;
            }
          }
        }
        setActiveSection(current);
      } else {
        // If we are on /my-works or another page
        setActiveSection(location.pathname.substring(1));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group shrink-0 relative z-50">
            <div className="w-10 h-10 shrink-0 rounded-full overflow-hidden border-2 border-brand-primary/50 group-hover:border-brand-primary transition-colors">
              <img 
                src={portfolioData.hero.profilePicture} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-text hidden sm:block whitespace-nowrap">
              Siri Chandana
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === (link.href.startsWith('/#') ? link.href.substring(2) : link.href.substring(1));
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors whitespace-nowrap rounded-full ${
                    isActive ? 'text-brand-primary' : 'text-brand-muted hover:text-brand-text'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-brand-primary/10 rounded-full z-0"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
            
            <div className="w-px h-6 bg-brand-border mx-2"></div>

            <button 
              onClick={toggleTheme}
              className="p-2 ml-2 rounded-full text-brand-muted hover:text-brand-text hover:bg-brand-muted/10 transition-colors shrink-0"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </nav>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 lg:hidden relative z-50">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-brand-card shadow-sm border border-brand-border text-brand-text shrink-0"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="p-2 rounded-full bg-brand-card shadow-sm border border-brand-border text-brand-text shrink-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <motion.div animate={{ rotate: mobileMenuOpen ? 90 : 0 }}>
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-brand-bg/95 backdrop-blur-md lg:hidden flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center gap-8 w-full px-6">
              {navLinks.map((link, i) => {
                const isActive = activeSection === (link.href.startsWith('/#') ? link.href.substring(2) : link.href.substring(1));
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-full max-w-xs"
                  >
                    <Link
                      to={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-center text-2xl font-semibold py-3 rounded-2xl transition-all ${
                        isActive
                          ? 'bg-brand-primary/10 text-brand-primary'
                          : 'text-brand-muted hover:text-brand-text hover:bg-brand-card'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
