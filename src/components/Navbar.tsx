import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Home, User, GraduationCap, Wrench, FolderOpen, Trophy, Mail } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Skills', href: '#skills', icon: Wrench },
  { label: 'Projects', href: '#projects', icon: FolderOpen },
  { label: 'Achievements', href: '#achievements', icon: Trophy },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navItems.map((item) => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = useCallback((href: string) => {
    setIsOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-8 ${scrolled ? 'glass-effect rounded-2xl mx-4 md:mx-8' : ''}`}>
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollTo('#home')}
            className="font-cinzel text-gold text-sm md:text-lg tracking-[0.2em] hover:text-magical-glow transition-colors cursor-hover"
          >
            THE WIZARD'S ARCHIVE
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.href.slice(1);
              return (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className={`relative px-3 py-2 rounded-lg font-inter text-sm transition-all duration-300 cursor-hover flex items-center gap-1.5 ${
                    isActive ? 'text-magical-glow' : 'text-secondary-text hover:text-text'
                  }`}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-accent to-magical-glow rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-text p-2 cursor-hover">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="glass-effect mx-4 mt-2 rounded-2xl p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.slice(1);
            return (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-inter text-sm transition-all duration-300 ${
                  isActive ? 'text-magical-glow bg-accent/10' : 'text-secondary-text hover:text-text hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
