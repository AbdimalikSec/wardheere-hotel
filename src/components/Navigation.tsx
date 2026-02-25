import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onNavigate: (section: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', section: 'home' },
    { label: 'Rooms', section: 'rooms' },
    { label: 'Location', section: 'location' },
    { label: 'Lobby', section: 'lobby' },
    { label: 'Spa', section: 'spa' },
    { label: 'Rooftop', section: 'rooftop' },
    { label: 'Gallery', section: 'gallery' },
    { label: 'Voices', section: 'experiences' },
    { label: 'Dining', section: 'dining' },
    { label: 'Events', section: 'events' },
    { label: 'Contact', section: 'contact' },
  ];

  const handleNavClick = (section: string) => {
    onNavigate(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${isScrolled ? 'bg-[#0B0F17]/90 backdrop-blur-md' : 'bg-transparent'
          }`}
      >
        <div className="flex items-center justify-between h-[72px] px-6 lg:px-12">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-[#F7F7F5] font-semibold text-xl tracking-wide hover:text-[#D4A14C] transition-colors"
          >
            Wardheere
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => handleNavClick(item.section)}
                className="nav-link"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#F7F7F5] p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-[#0B0F17]/98 backdrop-blur-xl transition-all duration-500 lg:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <button
              key={item.section}
              onClick={() => handleNavClick(item.section)}
              className="text-[#F7F7F5] text-2xl font-semibold uppercase tracking-wider hover:text-[#D4A14C] transition-colors"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-gold mt-8"
          >
            Check Availability
          </button>
        </div>
      </div>
    </>
  );
}
