import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';
import { PORTFOLIO_PROJECTS, CLIENTS } from '../data/companyData';

export const HomePage: React.FC = () => {
  const introductionFocus = [
    {
      label: 'Strategic Thinking',
      detail: 'Grounded market positioning and clear communication architecture before creative direction begins.',
    },
    {
      label: 'Creative Ideas',
      detail: 'Original concepts engineered to cut through advertising clutter and build lasting recall.',
    },
    {
      label: 'Brand Communication',
      detail: 'Cohesive verbal and visual expression that builds precise recognition for products and services.',
    },
    {
      label: 'Professional Execution',
      detail: 'Disciplined multi-channel coordination across print, broadcast, outdoor, digital, and events.',
    },
    {
      label: 'Technical Excellence',
      detail: 'High production standards backed by dedicated audio-visual studio facilities and design craft.',
    },
  ];

  const coreServices = [
    {
      number: '01',
      title: 'Brand Development',
      href: '/services#brand-development',
      description:
        'End-to-end brand strategy, naming, identity systems, slogan creation, brochures, newsletters, and corporate sales kits crafted to establish distinctive market presence.',
      capabilities: ['Brand Strategy & Naming', 'Logo & Visual Identity', 'Brand Communication', 'Marketing Collateral'],
      diagram: (
        <svg viewBox="0 0 120 72" fill="none" className="w-28 h-16 text-brand-charcoal/80" aria-hidden="true">
          <rect x="8" y="8" width="46" height="56" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="31" cy="36" r="13" stroke="#0877B9" strokeWidth="1.5" />
          <line x1="66" y1="18" x2="112" y2="18" stroke="currentColor" strokeWidth="1.25" />
          <line x1="66" y1="30" x2="104" y2="30" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
          <line x1="66" y1="42" x2="96" y2="42" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
          <rect x="66" y="52" width="22" height="12" stroke="#08A9E0" strokeWidth="1.25" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Advertising Solutions',
      href: '/services#advertising-solutions',
      description:
        'Integrated ATL and BTL campaigns spanning national print, television commercials, radio jingles, outdoor hoardings, POP displays, photography, and digital media.',
      capabilities: ['Strategic ATL & BTL', 'Print, Radio & TVC', 'Digital & Social Media', 'Hoardings & POP Displays'],
      diagram: (
        <svg viewBox="0 0 120 72" fill="none" className="w-28 h-16 text-brand-charcoal/80" aria-hidden="true">
          <rect x="8" y="10" width="64" height="40" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8 50 L28 30 L44 42 L58 24 L72 38" stroke="#0877B9" strokeWidth="1.5" />
          <rect x="80" y="18" width="32" height="44" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="96" cy="34" r="7" stroke="#08A9E0" strokeWidth="1.25" />
          <line x1="22" y1="60" x2="58" y2="60" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Event Management',
      href: '/services#event-management',
      description:
        'Turnkey event management solutions combining creative planning, venue branding, production coordination, and comprehensive promotional support for memorable live experiences.',
      capabilities: ['Event Management Solutions', 'Creative Planning', 'On-Ground Coordination', 'Promotional Support'],
      diagram: (
        <svg viewBox="0 0 120 72" fill="none" className="w-28 h-16 text-brand-charcoal/80" aria-hidden="true">
          <path d="M12 56 L36 20 L60 56 L84 20 L108 56" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="60" cy="24" r="9" stroke="#0877B9" strokeWidth="1.5" />
          <line x1="12" y1="62" x2="108" y2="62" stroke="#08A9E0" strokeWidth="1.25" />
        </svg>
      ),
    },
  ];

  // Featured curated work (verified portfolio assets without duplicate thumbnails)
  const featuredWorkIds = ['project-13', 'project-1', 'project-4', 'project-3'];
  const featuredWork = featuredWorkIds
    .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const approachSteps = [
    {
      step: '01',
      name: 'LISTEN',
      description: 'Understand the client’s business, requirements, and objectives.',
    },
    {
      step: '02',
      name: 'THINK',
      description: 'Explore creative ideas and formulate clear strategic approaches.',
    },
    {
      step: '03',
      name: 'SOLVE',
      description: 'Identify the most effective advertising and brand solution.',
    },
    {
      step: '04',
      name: 'EXECUTE',
      description: 'Bring every creative and technical aspect of the project to life.',
    },
    {
      step: '05',
      name: 'LAUNCH',
      description: 'Deliver the final solution cleanly on budget and on time.',
    },
  ];

  const selectedClients = CLIENTS.slice(0, 12);

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Infinity Advertising Pvt. Ltd. | Creative Advertising Agency Nepal"
        description="Infinity Advertising Pvt. Ltd. is a full-service creative advertising agency in Kathmandu, Nepal delivering strategic brand development, 360° advertising solutions, and creative event management."
        canonicalPath="/"
      />

      {/* =================================================================== */}
      {/* SECTION 2: HERO                                                     */}
      {/* =================================================================== */}
      <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-hidden border-b border-brand-light-gray/70">
        {/* Subtle Architectural Infinity Line Background */}
        <div className="pointer-events-none absolute -top-24 right-0 w-[640px] lg:w-[820px] opacity-[0.06]" aria-hidden="true">
          <svg viewBox="0 0 600 300" fill="none" className="w-full h-auto">
            <path
              d="M 150 150 C 70 70, 70 230, 150 150 C 230 70, 370 230, 450 150 C 530 70, 530 230, 450 150 C 370 70, 230 230, 150 150 Z"
              stroke="#0877B9"
              strokeWidth="1.5"
              className="infinity-path"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up space-y-10 lg:space-y-14">
            {/* Editorial Headline Block */}
            <div className="max-w-5xl space-y-6">
              <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                <span className="w-8 h-[1px] bg-brand-blue" />
                <span>INFINITY ADVERTISING</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-[-0.03em] text-brand-charcoal leading-[1.06]">
                Ideas That Inspire.{' '}
                <span className="text-brand-blue block sm:inline">Creativity That Moves Brands.</span>
              </h1>
            </div>

            {/* Asymmetric Visual + Editorial Intro Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-5 space-y-8 pb-2">
                <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed max-w-md">
                  We bring strategy, creativity and execution together to create meaningful brand experiences and impactful advertising solutions.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-brand-charcoal text-white text-sm font-medium tracking-tight hover:bg-brand-blue transition-colors duration-200 group"
                  >
                    <span>Explore Our Work</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/contact"
                    className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full border border-brand-charcoal/25 text-brand-charcoal text-sm font-medium tracking-tight hover:border-brand-blue hover:text-brand-blue transition-colors duration-200"
                  >
                    <span>Let's Talk</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Minimal Metadata Bar */}
                <div className="pt-8 border-t border-brand-light-gray flex flex-wrap gap-x-8 gap-y-2 text-xs text-brand-charcoal/55">
                  <span>Kathmandu, Nepal</span>
                  <span>Brand • Advertising • Events</span>
                  <span>Sales-Driven Creative Studio</span>
                </div>
              </div>

              {/* Curated Editorial Studio Image */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-sm bg-[#F5F6F7]">
                  <img
                    src="/assets/editorial/hero-studio.jpg"
                    alt="Minimalist creative director workspace with brand guidelines book and color swatches"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                  {/* Subtle brand caption strip */}
                  <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-gradient-to-t from-brand-charcoal/55 to-transparent flex items-center justify-between text-[11px] text-white/90 tracking-wide">
                    <span>An Odyssey of Creativity</span>
                    <span className="font-mono opacity-80">27.6918° N, 85.3170° E</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: INTRODUCTION                                             */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  WHO WE ARE
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-brand-charcoal tracking-tight leading-[1.12]">
                  More Than Advertising. A Creative Partnership.
                </h2>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group"
                  >
                    <span>Discover Infinity</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 space-y-8">
                <p className="text-lg sm:text-xl text-brand-charcoal/85 leading-relaxed font-normal">
                  Infinity Advertising Pvt. Ltd. is a full-fledged advertising agency involved in creating, planning and handling advertising and promotional strategies to build precise brand recognition for our clients’ products and services.
                </p>

                <div className="border-t border-brand-light-gray divide-y divide-brand-light-gray">
                  {introductionFocus.map((item, idx) => (
                    <div key={idx} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                      <div className="sm:col-span-4 text-sm font-bold text-brand-charcoal">
                        {item.label}
                      </div>
                      <div className="sm:col-span-8 text-sm text-brand-charcoal/70 leading-relaxed">
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: SERVICES OVERVIEW                                        */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F6F7] border-y border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-brand-charcoal/15">
              <div className="max-w-2xl space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  WHAT WE DO
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  Creative Solutions for Ambitious Brands.
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal hover:text-brand-blue transition-colors group shrink-0"
              >
                <span>View Full Capabilities</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Typography-Driven Editorial Service Rows */}
          <div className="divide-y divide-brand-charcoal/15">
            {coreServices.map((service, index) => (
              <Reveal key={service.number} delay={index * 80}>
                <div className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group">
                  {/* Number & Minimal Diagram */}
                  <div className="lg:col-span-3 flex items-center justify-between lg:justify-start lg:space-x-8">
                    <span className="text-sm font-mono font-bold text-brand-blue tracking-widest">
                      {service.number}
                    </span>
                    <div className="transition-transform duration-300 group-hover:translate-x-1">
                      {service.diagram}
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <div className="lg:col-span-6 space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-brand-charcoal/55">
                      {service.capabilities.map((cap, i) => (
                        <span key={i}>
                          {i > 0 && <span className="mr-4 text-brand-charcoal/25">/</span>}
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Explore Service Link */}
                  <div className="lg:col-span-3 lg:text-right">
                    <Link
                      to={service.href}
                      className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal hover:text-brand-blue transition-colors group/link"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: SELECTED WORK                                            */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  SELECTED WORK
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  Creativity in Every Detail.
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group shrink-0"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Asymmetrical Editorial Portfolio Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {featuredWork.map((project, index) => {
              // Asymmetrical layout: Row 1 (7 + 5 cols), Row 2 (5 + 7 cols)
              const colSpan =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const aspectRatio =
                index === 0 || index === 3 ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[16/12]';

              return (
                <Reveal key={project.id} delay={index * 90} className={colSpan}>
                  <Link
                    to={`/portfolio/${project.id}`}
                    className="group block space-y-4"
                  >
                    <div className={`relative ${aspectRatio} overflow-hidden rounded-sm bg-[#F5F6F7] border border-brand-light-gray`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-4 pt-1">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-widest text-brand-blue">
                          <span>{project.category}</span>
                          <span className="text-brand-charcoal/25">•</span>
                          <span className="text-brand-charcoal/55 font-normal normal-case tracking-normal">
                            {project.isDemo ? 'Unpublished Placeholder' : project.client}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors leading-snug">
                          {project.title}
                        </h3>
                      </div>

                      <span className="p-2 rounded-full border border-brand-light-gray text-brand-charcoal/60 group-hover:border-brand-blue group-hover:text-brand-blue transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: OUR APPROACH (5-STAGE TIMELINE)                          */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F6F7] border-y border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-4 mb-16">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                OUR APPROACH
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                From Understanding to Execution.
              </h2>
            </div>
          </Reveal>

          {/* Horizontal Timeline (Desktop) / Vertical Timeline (Mobile) */}
          <Reveal delay={100}>
            <div className="relative">
              {/* Desktop Horizontal Connector */}
              <div className="hidden lg:block absolute top-3.5 left-0 right-0 h-[1px] bg-brand-charcoal/15" aria-hidden="true" />

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 border-l lg:border-l-0 border-brand-charcoal/15 pl-6 lg:pl-0">
                {approachSteps.map((item) => (
                  <div key={item.step} className="relative lg:pt-10">
                    {/* Node Dot */}
                    <span
                      className="absolute -left-[29px] top-1 lg:left-0 lg:top-[9px] w-2.5 h-2.5 rounded-full bg-brand-blue ring-4 ring-[#F5F6F7]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2.5">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-xs font-mono font-bold text-brand-blue">
                          {item.step}
                        </span>
                        <h3 className="text-base font-extrabold tracking-wide text-brand-charcoal">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: CLIENTS                                                  */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  CLIENTS
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  Partnerships Built on Collaboration.
                </h2>
              </div>
              <Link
                to="/clients"
                className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-blue hover:border-brand-blue transition-colors group shrink-0"
              >
                <span>View All Clients</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Clean Typographic Client Grid */}
          <Reveal delay={80}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-brand-light-gray">
              {selectedClients.map((client) => (
                <div
                  key={client.id}
                  className="p-6 sm:p-8 border-r border-b border-brand-light-gray bg-white hover:bg-[#F5F6F7]/70 transition-colors flex flex-col justify-between min-h-[124px]"
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] text-brand-charcoal/45 font-medium">
                    {client.category}
                  </span>
                  <div className="text-sm sm:text-base font-bold text-brand-charcoal tracking-tight pt-3">
                    {client.name}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: FINAL CTA                                                */}
      {/* =================================================================== */}
      <section className="py-24 lg:py-32 bg-brand-charcoal text-white relative overflow-hidden">
        {/* Subtle Architectural Infinity Accent */}
        <div className="pointer-events-none absolute -right-24 -bottom-20 w-[520px] opacity-10" aria-hidden="true">
          <svg viewBox="0 0 600 300" fill="none" className="w-full h-auto">
            <path
              d="M 150 150 C 70 70, 70 230, 150 150 C 230 70, 370 230, 450 150 C 530 70, 530 230, 450 150 C 370 70, 230 230, 150 150 Z"
              stroke="#08A9E0"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-7">
              <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08]">
                Have an Idea? Let’s Make It Happen.
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Let’s work together to create something meaningful for your brand.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-full bg-white text-brand-charcoal text-sm font-semibold tracking-tight hover:bg-brand-cyan hover:text-white transition-colors duration-200 group"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
