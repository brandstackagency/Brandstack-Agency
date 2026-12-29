import React, { useState, useEffect } from 'react';
import EditableLogo from '@/components/feature/EditableLogo';

interface NavbarProps {
  theme?: 'dark' | 'light';
}

export default function Navbar({ theme = 'dark' }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (path: string) => {
    if (
      typeof window !== 'undefined' &&
      typeof (window as any).REACT_APP_NAVIGATE === 'function'
    ) {
      (window as any).REACT_APP_NAVIGATE(path);
      setIsMobileMenuOpen(false);
    }
  };

  const linkClass = `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
    isLight ? 'text-[#17140F]/55 hover:text-[#17140F]' : 'text-white/50 hover:text-white'
  }`;

  const scrolledBg = isLight
    ? 'bg-[#F6F3EE]/95 backdrop-blur-md border-b border-black/[0.08]'
    : 'bg-[#0C0B11]/95 backdrop-blur-md border-b border-white/[0.06]';

  const barClass = isLight ? 'bg-[#17140F]' : 'bg-white';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? scrolledBg : 'bg-transparent'
        }`}
      >
        <div className="px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-18">
            <button onClick={() => navigate('/')} className="flex items-center cursor-pointer">
              <EditableLogo
                className="text-lg font-black transition-all duration-300"
                alt="Brandstack Agency"
                variant={isLight ? 'light' : 'dark'}
              />
            </button>

            <div className="hidden md:flex items-center gap-7">
              <button onClick={() => navigate('/pricing')} className={linkClass}>
                Pricing
              </button>
              <button onClick={() => navigate('/projects')} className={linkClass}>
                Projects
              </button>
              <button onClick={() => navigate('/brandstack')} className={linkClass}>
                About Us
              </button>
              <button onClick={() => navigate('/contact')} className={linkClass}>
                Contact
              </button>
              <button
                onClick={() => navigate('/book')}
                className="px-5 py-2 bg-gradient-to-r from-[#6b21a8] via-[#7C3AED] to-[#a855f7] text-white text-sm font-semibold rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                Book a Call
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center cursor-pointer"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-3.5 flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 transition-all duration-300 ${barClass} ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                <span
                  className={`w-full h-0.5 transition-all duration-300 ${barClass} ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`w-full h-0.5 transition-all duration-300 ${barClass} ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isLight ? 'bg-[#F6F3EE]' : 'bg-[#0C0B11]'
        } ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {[
            { label: 'Pricing', path: '/pricing' },
            { label: 'Projects', path: '/projects' },
            { label: 'About Us', path: '/brandstack' },
            { label: 'Contact', path: '/contact' },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`text-2xl font-semibold transition-colors cursor-pointer ${
                isLight ? 'text-[#17140F]/80 hover:text-[#17140F]' : 'text-white/80 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => navigate('/book')}
            className="px-8 py-4 bg-gradient-to-r from-[#6b21a8] via-[#7C3AED] to-[#a855f7] text-white text-lg font-semibold rounded-full hover:opacity-90 transition-all duration-300 whitespace-nowrap cursor-pointer mt-4"
          >
            Book a Call
          </button>
        </div>
      </div>
    </>
  );
}