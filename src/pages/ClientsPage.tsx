import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { CLIENTS } from '../data/companyData';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';

export const ClientsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Telecom & Tech',
    'Education',
    'Healthcare & Pharma',
    'Tourism & Hospitality',
    'Coffee & Agriculture',
    'Manufacturing & Trade',
    'Corporate',
  ];

  const filteredClients = CLIENTS.filter((client) => {
    const matchesCategory = selectedCategory === 'All' || client.category === selectedCategory;
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Clients | Brands We've Worked With — Infinity Advertising"
        description="Discover the organizations and brands Infinity Advertising Pvt. Ltd. has worked with across telecommunications, education, healthcare, tourism, coffee, and trade in Nepal."
        canonicalPath="/clients"
      />

      {/* =================================================================== */}
      {/* HERO SECTION                                                        */}
      {/* =================================================================== */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55 mb-10"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-charcoal font-semibold">Clients</span>
          </nav>

          <div className="animate-fade-up max-w-3xl space-y-5">
            <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
              <span className="w-8 h-[1px] bg-brand-blue" />
              <span>OUR CLIENTS</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
              Brands We’ve Worked With.
            </h1>

            <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-2xl">
              We value lasting client relationships built through strategic thinking, attentive communication, and meaningful advertising work across Nepal.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CLIENT DIRECTORY WALL                                               */}
      {/* =================================================================== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls: Wrap-friendly Sector Filter & Search */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-brand-light-gray">
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
              role="tablist"
              aria-label="Client Sectors"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative pb-1.5 text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-brand-blue font-semibold'
                        : 'text-brand-charcoal/60 hover:text-brand-charcoal'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-brand-blue transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-64 shrink-0">
              <Search className="w-4 h-4 text-brand-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter client name..."
                aria-label="Filter client name"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F2F4F6] border border-brand-light-gray rounded-sm focus:outline-none focus:bg-white focus:border-brand-blue transition-colors"
              />
            </div>
          </div>

          {/* Typographic Architectural Client Grid */}
          {filteredClients.length > 0 ? (
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-brand-light-gray">
                {filteredClients.map((client) => (
                  <div
                    key={client.id}
                    className="group p-7 sm:p-8 border-r border-b border-brand-light-gray bg-white hover:bg-[#F2F4F6]/80 transition-colors flex flex-col justify-between min-h-[140px]"
                  >
                    <span className="text-[10px] uppercase tracking-[0.18em] text-brand-charcoal/45 font-semibold group-hover:text-brand-blue transition-colors">
                      {client.category}
                    </span>

                    <h2 className="text-base sm:text-lg font-bold text-brand-charcoal tracking-tight leading-snug pt-4">
                      {client.name}
                    </h2>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : (
            <div className="py-16 text-center text-sm text-brand-charcoal/60 border border-brand-light-gray bg-[#F2F4F6]/40">
              No client names match "{searchQuery}".
            </div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CLOSING CTA                                                         */}
      {/* =================================================================== */}
      <section className="py-24 lg:py-32 bg-brand-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-7">
              <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08]">
                Let’s Build Your Brand Together.
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Connect with Infinity Advertising to discuss your brand strategy, campaign creative, or communication requirements.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-full bg-white text-brand-charcoal text-sm font-semibold tracking-tight hover:bg-brand-cyan hover:text-white transition-colors duration-200 group"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;
