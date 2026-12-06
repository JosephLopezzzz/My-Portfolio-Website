import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import GlassSurface from './GlassSurface';
import { useActiveSection } from '@/hooks/useActiveSection';
import { usePortfolioSound } from '@/lib/portfolioSounds';

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const activeSection = useActiveSection();
  const { playCue } = usePortfolioSound();

  const setMenuOpen = (open: boolean) => {
    setIsOpen(open);
    playCue(open ? "open" : "close");
  };

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      if (currentScrollY < 80) setIsNavVisible(true);
      else if (currentScrollY > previousScrollY + 4) setIsNavVisible(false);
      else if (currentScrollY < previousScrollY - 4) setIsNavVisible(true);
      previousScrollY = currentScrollY;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setMenuOpen(false)}
        />
      )}
      
      <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-max max-w-[95%] transition-all duration-300 ${isNavVisible || isOpen ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0 pointer-events-none'}`}>
        <GlassSurface
          width="100%"
          height={isScrolled ? 52 : 64}
          borderRadius={32}
          borderWidth={0.02}
          backgroundOpacity={isScrolled ? 0.97 : 0.6}
          opacity={0.8}
          blur={isScrolled ? 16 : 12}
          distortionScale={-25}
          className={`transition-all duration-300 ${
            isScrolled ? 'shadow-lg shadow-background/50 border border-border/40' : ''
          }`}
        >
          <div className="w-full flex items-center gap-6 px-5 sm:px-8">
            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-3 lg:gap-5">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  data-sound="click"
                  data-sound-hover
                  href={link.href}
                  className={`nav-link ${
                    activeSection === link.id 
                      ? 'active font-semibold' 
                      : ''
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4">
              <button
                data-sound-hover
                onClick={() => setMenuOpen(!isOpen)}
                className="md:hidden p-2 hover:bg-secondary transition-colors z-50 relative"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </GlassSurface>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`md:hidden relative z-50 mt-4 overflow-hidden rounded-2xl transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-[32rem] opacity-100 shadow-[0_18px_44px_rgba(0,0,0,0.35)]' : 'max-h-0 opacity-0 shadow-none'
          }`}
        >
          {isOpen && (
            <GlassSurface width="100%" height="auto" borderRadius={16} backgroundOpacity={0.9} distortionScale={-15}>
              <nav aria-label="Mobile navigation" className="w-full flex flex-col gap-1 p-4">
                {navLinks.map((link, index) => (
                  <a
                    key={link.name}
                    data-sound="click"
                    data-sound-hover
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-xl px-4 py-3 transition-all duration-300 ${
                      activeSection === link.id
                        ? 'bg-secondary/50 text-foreground font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                    }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </GlassSurface>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
