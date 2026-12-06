import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';

export const ServicesPage: React.FC = () => {
  const brandCapabilities = [
    'Brand communication',
    'Brand naming',
    'Brand identity and logo design',
    'Slogans and brand messaging',
    'Brochures, newsletters, sales kits, proposals, and presentations',
  ];

  const advertisingGroups = [
    {
      label: 'ATL Advertising',
      detail: 'Newspapers and magazines',
    },
    {
      label: 'Electronic Advertising',
      detail: 'Radio jingles, radio spots, and TV commercials',
    },
    {
      label: 'Digital Advertising',
      detail: 'Digital platforms and social media',
    },
    {
      label: 'BTL Advertising',
      detail: 'Hoardings, pole banners, and point-of-purchase materials',
    },
    {
      label: 'Production Craft',
      detail: 'Photography and videography',
    },
  ];

  const eventCapabilities = [
    {
      title: 'Event planning and management',
      detail:
        'Structured planning and coordination tailored around your organizational timeline, venue logistics, and audience experience.',
    },
    {
      title: 'Advertising and promotional event support',
      detail:
        'Cohesive event branding, print and outdoor collateral, and pre-to-post promotional visibility that extends campaign reach.',
    },
  ];

  const integrationBenefits = [
    {
      number: '01',
      title: 'Unified Brand Voice',
      description:
        'When brand identity, advertising campaigns, and live event promotion are conceived by one team, every audience touchpoint carries consistent visual and strategic clarity.',
    },
    {
      number: '02',
      title: 'Strategic Multi-Channel Reach',
      description:
        'Print, electronic broadcast, digital social platforms, and on-ground BTL placements reinforce one another to elevate recall and commercial response.',
    },
    {
      number: '03',
      title: 'Focused Return on Investment',
      description:
        'Integrating creative planning with disciplined execution eliminates fragmentation and ensures advertising budgets work efficiently toward measurable growth.',
    },
  ];

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Services | Creative Solutions & Advertising — Infinity Advertising"
        description="Explore Infinity Advertising Pvt. Ltd.'s capabilities in Brand Development, Advertising Solutions (ATL, Electronic, Digital, BTL, Photography & Videography), and Event Management in Kathmandu, Nepal."
        canonicalPath="/services"
      />

      {/* =================================================================== */}
      {/* HERO SECTION                                                        */}
      {/* =================================================================== */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-brand-light-gray/70 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55 mb-10"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-charcoal font-semibold">Services</span>
          </nav>

          <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                <span className="w-8 h-[1px] bg-brand-blue" />
                <span>OUR SERVICES</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
                Creative Solutions.{' '}
                <span className="text-brand-blue block">Meaningful Impact.</span>
              </h1>

              <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-2xl">
                Infinity Advertising Pvt. Ltd. develops, plans, and executes strategic advertising and promotional strategies designed to build precise brand recognition for your products and services.
              </p>

              {/* Quick Anchor Index */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-brand-charcoal/60">
                <a href="#brand-development" className="hover:text-brand-blue transition-colors">
                  01 Brand Development
                </a>
                <span className="text-brand-charcoal/20">/</span>
                <a href="#advertising-solutions" className="hover:text-brand-blue transition-colors">
                  02 Advertising Solutions
                </a>
                <span className="text-brand-charcoal/20">/</span>
                <a href="#event-management" className="hover:text-brand-blue transition-colors">
                  03 Event Management
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-[#F2F4F6]">
                <img
                  src="/assets/editorial/story-production.jpg"
                  alt="Infinity Advertising creative studio production camera and art direction setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 01. BRAND DEVELOPMENT                                               */}
      {/* =================================================================== */}
      <section id="brand-development" className="py-20 lg:py-28 scroll-mt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <div className="text-xs font-mono font-bold text-brand-blue tracking-widest">
                    01 / BRAND DEVELOPMENT
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                    Brand Development
                  </h2>
                  <p className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed max-w-2xl">
                    We craft foundational brand systems that clarify positioning, distinguish your products in competitive markets, and equip your team with cohesive communication collateral.
                  </p>
                </div>

                {/* Clean Editorial Capabilities List */}
                <div className="border-t border-brand-light-gray divide-y divide-brand-light-gray">
                  {brandCapabilities.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-brand-charcoal"
                    >
                      <span>{item}</span>
                      <span className="text-xs font-mono text-brand-charcoal/40">
                        0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    to="/contact?service=Brand%20Development"
                    className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group"
                  >
                    <span>Discuss Brand Development</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-[#F2F4F6]">
                  <img
                    src="/assets/editorial/about-editorial.jpg"
                    alt="Brand identity layout studies, paper stocks, and geometric design samples"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02. ADVERTISING SOLUTIONS                                           */}
      {/* =================================================================== */}
      <section
        id="advertising-solutions"
        className="py-20 lg:py-28 scroll-mt-24 bg-[#F2F4F6] border-y border-brand-light-gray/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-white border border-brand-light-gray">
                  <img
                    src="/assets/portfolio/5.jpg"
                    alt="Nationwide Nepali press and consumer advertising campaign designed by Infinity Advertising"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <p className="text-xs text-brand-charcoal/55">
                  Multi-channel print and campaign execution from the Infinity Advertising archive.
                </p>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
                <div className="space-y-4">
                  <div className="text-xs font-mono font-bold text-brand-blue tracking-widest">
                    02 / ADVERTISING SOLUTIONS
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                    Advertising Solutions
                  </h2>
                  <p className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed max-w-2xl">
                    Advertising carries strategic ideas directly to the audience. We combine creative thinking, media planning, and technical craft across print, broadcast, digital, outdoor, and visual production.
                  </p>
                </div>

                {/* Editorial Channel Breakdown */}
                <div className="border-t border-brand-charcoal/15 divide-y divide-brand-charcoal/15">
                  {advertisingGroups.map((group) => (
                    <div
                      key={group.label}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-5 text-sm font-bold text-brand-charcoal">
                        {group.label}
                      </div>
                      <div className="sm:col-span-7 text-sm text-brand-charcoal/75">
                        {group.detail}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    to="/contact?service=Advertising%20Solutions"
                    className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group"
                  >
                    <span>Plan an Advertising Campaign</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03. EVENT MANAGEMENT                                                */}
      {/* =================================================================== */}
      <section id="event-management" className="py-20 lg:py-28 scroll-mt-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <div className="text-xs font-mono font-bold text-brand-blue tracking-widest">
                    03 / EVENT MANAGEMENT
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                    Event Management
                  </h2>
                  <p className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed max-w-2xl">
                    Delivering focused event management solutions backed by creative planning, coordinated execution, and promotional advertising support aligned to your business goals.
                  </p>
                </div>

                <div className="border-t border-brand-light-gray divide-y divide-brand-light-gray">
                  {eventCapabilities.map((item, idx) => (
                    <div key={idx} className="py-5 space-y-1.5">
                      <h3 className="text-base sm:text-lg font-bold text-brand-charcoal">
                        {item.title}
                      </h3>
                      <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    to="/contact?service=Event%20Management"
                    className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group"
                  >
                    <span>Discuss Event Coordination</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#F2F4F6] border border-brand-light-gray">
                  <img
                    src="/assets/portfolio/13.jpg"
                    alt="Nepal Telecom sports sponsorship promotional creative managed by Infinity Advertising"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <p className="text-xs text-brand-charcoal/55">
                  Promotional sponsorship and event support creative from the Infinity Advertising archive.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* INTEGRATED VALUE SECTION                                            */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F2F4F6] border-t border-brand-light-gray/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-4 mb-14">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                INTEGRATED APPROACH
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                Why Integrated Advertising Matters.
              </h2>
              <p className="text-base text-brand-charcoal/75 leading-relaxed">
                Separate vendors create fragmented messages. Combining strategy, creative execution, media, and events under one studio builds enduring commercial strength.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-brand-charcoal/15 bg-white">
              {integrationBenefits.map((benefit) => (
                <div
                  key={benefit.number}
                  className="p-8 sm:p-10 border-r border-b border-brand-charcoal/15 space-y-6"
                >
                  <span className="text-xs font-mono font-bold text-brand-blue block">
                    {benefit.number}
                  </span>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-brand-charcoal">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CLOSING CTA                                                         */}
      {/* =================================================================== */}
      <section className="py-24 lg:py-32 bg-brand-charcoal text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-7">
              <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08]">
                Let’s Create Something Meaningful.
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Share your brand objectives or upcoming campaign brief and let our team help turn strategy into effective creative work.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-full bg-white text-brand-charcoal text-sm font-semibold tracking-tight hover:bg-brand-cyan hover:text-white transition-colors duration-200 group"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center space-x-2 px-7 py-4 rounded-full border border-white/25 text-white text-sm font-semibold tracking-tight hover:border-brand-cyan hover:text-brand-cyan transition-colors duration-200"
                >
                  <span>Explore Selected Work</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
