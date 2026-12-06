import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <footer className="bg-brand-charcoal text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Column 1: Logo & Agency Bio (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/assets/infinity-logo.png"
                alt="Infinity Advertising Pvt. Ltd."
                className="h-11 w-auto object-contain bg-white px-3 py-1.5 rounded-sm"
              />
            </Link>

            <div className="text-brand-cyan text-xs font-semibold uppercase tracking-[0.18em]">
              {COMPANY_INFO.tagline}
            </div>

            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Infinity Advertising Pvt. Ltd. is a full-fledged creative advertising agency in Kathmandu, Nepal involved in creating, planning, and managing advertising and promotional strategies.
            </p>
          </div>

          {/* Column 2: Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/50">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/50">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/50">
              Kathmandu Studio
            </h4>

            <div className="space-y-3 text-sm text-white/80">
              <a
                href={COMPANY_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-2.5 hover:text-brand-cyan transition-colors group"
              >
                <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </a>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-cyan shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="hover:text-brand-cyan transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-cyan shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-brand-cyan transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-widest text-white border-b border-white/30 pb-1 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Scroll Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {CURRENT_YEAR} {COMPANY_INFO.legalName}. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-full border border-white/15 hover:border-brand-cyan hover:text-brand-cyan text-white/70 transition-colors"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
