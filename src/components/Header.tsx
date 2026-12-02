import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const location = useLocation();
  const mobileMenuOpen = mobileMenuPath === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Clients', path: '/clients' },
    { label: 'Insights', path: '/insights' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-brand-light-gray/90 py-3.5 shadow-[0_1px_18px_rgba(41,41,45,0.04)]'
          : 'bg-white/95 border-b border-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          {/* Left: Official Infinity Logo */}
          <Link
            to="/"
            className="group flex items-center shrink-0 focus:outline-none"
            aria-label="Infinity Advertising Pvt. Ltd. Home"
          >
            <img
              src="/assets/infinity-logo.png"
              alt="Infinity Advertising Pvt. Ltd."
              className="h-9 sm:h-11 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
          </Link>

          {/* Right: Desktop Navigation Links & Let's Talk CTA */}
          <div className="hidden lg:flex items-center space-x-7 xl:space-x-8">
            <nav className="flex items-center space-x-6 xl:space-x-7" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `relative py-1.5 text-[13px] xl:text-sm font-medium tracking-tight transition-colors duration-200 ${
                      isActive
                        ? 'text-brand-blue font-semibold'
                        : 'text-brand-charcoal/75 hover:text-brand-charcoal'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-brand-blue transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <Link
              to="/contact"
              className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-brand-charcoal text-white text-xs xl:text-sm font-medium tracking-tight hover:bg-brand-blue transition-colors duration-200"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuPath(mobileMenuOpen ? null : location.pathname)}
            className="lg:hidden p-2 rounded-md text-brand-charcoal hover:bg-[#F5F6F7] transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-brand-charcoal" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen ? 'max-h-[540px] border-t border-brand-light-gray bg-white' : 'max-h-0'
        }`}
      >
        <div className="px-5 pt-4 pb-6 space-y-1">
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuPath(null)}
                className={`block px-3 py-2.5 text-base font-medium transition-colors border-l-2 ${
                  isActive
                    ? 'border-brand-blue text-brand-blue font-semibold bg-[#F5F6F7]'
                    : 'border-transparent text-brand-charcoal/80 hover:text-brand-charcoal hover:bg-[#F5F6F7]/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-4 mt-3 border-t border-brand-light-gray space-y-3">
            <Link
              to="/contact"
              onClick={() => setMobileMenuPath(null)}
              className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-full bg-brand-charcoal text-white text-sm font-medium hover:bg-brand-blue transition-colors"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-brand-charcoal/65 pt-1">
              <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center space-x-1 hover:text-brand-blue">
                <Phone className="w-3.5 h-3.5 text-brand-blue" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <span className="text-brand-charcoal/30">•</span>
              <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center space-x-1 hover:text-brand-blue">
                <Mail className="w-3.5 h-3.5 text-brand-blue" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
