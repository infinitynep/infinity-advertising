import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO, CLIENTS } from '../data/companyData';

export const AboutPage: React.FC = () => {
  const highlights = [
    {
      label: 'Strategic Methods',
      description: 'Research-backed planning that defines clear brand positioning and audience reach.',
    },
    {
      label: 'Creative Thinking',
      description: 'Original concepts designed to communicate brand value clearly and memorably.',
    },
    {
      label: 'Advertising Planning',
      description: 'Coordinated ATL, BTL, print, broadcast, outdoor, and digital promotional schedules.',
    },
    {
      label: 'Execution',
      description: 'End-to-end management across design, print media, commercial campaigns, and events.',
    },
    {
      label: 'Technical Excellence',
      description: 'Studio-grade audio-visual production and refined pre-press craftsmanship.',
    },
  ];

  const philosophyStatements = [
    {
      number: '01',
      title: 'Deliver Measurable Results',
      description:
        'Every campaign is built around clear business goals, tangible audience response, and real commercial outcomes.',
    },
    {
      number: '02',
      title: 'Support Sustainable & Profitable Growth',
      description:
        'We partner with brands to build enduring recognition, long-term customer trust, and steady market expansion.',
    },
    {
      number: '03',
      title: 'Focus on Return on Investment',
      description:
        'Our philosophy prioritizes smart media placement and effective creative work that maximizes marketing investment.',
    },
    {
      number: '04',
      title: 'Understand Clients’ Businesses & Objectives',
      description:
        'Before proposing creative concepts, we take time to understand each organization’s market, product, and goals.',
    },
    {
      number: '05',
      title: 'Create Sales-Driven Campaigns',
      description:
        'Creativity at Infinity serves a commercial purpose: turning attention into customer preference and action.',
    },
  ];

  const thinkingPrinciples = [
    {
      number: '01',
      title: 'Strategic Thinking',
      description:
        'Every project begins with clarity—evaluating customer expectations, market dynamics, and brand objectives before execution.',
    },
    {
      number: '02',
      title: 'Creative Ideas',
      description:
        'Inventive visual and verbal storytelling designed to differentiate your products and resonate authentically.',
    },
    {
      number: '03',
      title: 'Technical Excellence',
      description:
        'Consistent production precision across typography, photography, broadcast commercials, print collateral, and event staging.',
    },
    {
      number: '04',
      title: 'Measurable Results',
      description:
        'Disciplined follow-through aimed at helping clients achieve clear recognition, engagement, and sales targets.',
    },
  ];

  const processStages = [
    {
      step: '01',
      title: 'LISTEN',
      description: 'Understand the client’s business and objectives.',
    },
    {
      step: '02',
      title: 'THINK',
      description: 'Explore creative and strategic possibilities.',
    },
    {
      step: '03',
      title: 'SOLVE',
      description: 'Identify the most effective solution.',
    },
    {
      step: '04',
      title: 'EXECUTE',
      description: 'Bring the chosen solution to life.',
    },
    {
      step: '05',
      title: 'LAUNCH',
      description: 'Deliver the project on budget and on time.',
    },
  ];

  const peopleTraits = [
    {
      title: 'Creative Thinkers',
      description: 'Curious, original minds crafting thoughtful ideas that help brands stand out cleanly.',
    },
    {
      title: 'Professional & Punctual',
      description: 'Disciplined project coordination respecting deadlines, commitments, and publishing schedules.',
    },
    {
      title: 'Friendly & Understanding',
      description: 'Approachable collaboration built around transparent communication and attentive listening.',
    },
    {
      title: 'Knowledgeable About Local Markets',
      description: 'Deep familiarity with Nepal’s cultural context, consumer habits, and regional media channels.',
    },
    {
      title: 'Fresh Outlook Combined with Experience',
      description: 'Contemporary creative sensibilities grounded in practical agency execution.',
    },
    {
      title: 'Motivated & Focused on Client Results',
      description: 'A unified team driven by seeing partner brands communicate clearly and grow.',
    },
  ];

  const selectedClientNames = [
    'Nepal Telecom',
    'Presidential Graduate School',
    'Oxford International Pvt. Ltd.',
    '3 Sisters Adventure Trekking Pvt. Ltd.',
    'Nepal Coffee Producers Association',
    'Blue Ocean Health Care',
    'Borderlands Resort Pvt. Ltd.',
    'Himalayan Coffee Trading',
  ];
  const selectedClients = CLIENTS.filter((c) => selectedClientNames.includes(c.name));

  // Structured data strictly grounded in verified agency info
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AdvertisingAgency',
    name: COMPANY_INFO.name,
    url: 'https://www.infinityadv.com.np/about',
    logo: 'https://www.infinityadv.com.np/assets/infinity-logo.png',
    description:
      'Discover Infinity Advertising Pvt. Ltd., a Kathmandu-based creative advertising agency focused on brand development, advertising solutions and strategic creative communication.',
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_INFO.address,
      addressLocality: 'Kathmandu',
      addressRegion: 'Bagmati',
      addressCountry: 'NP',
    },
    knowsAbout: [
      'Brand Development',
      'Advertising Solutions',
      'Event Management',
      'Brand Strategy',
      'Commercial Production',
    ],
  };

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="About Infinity Advertising Pvt. Ltd. | Creative Agency Nepal"
        description="Discover Infinity Advertising Pvt. Ltd., a Kathmandu-based creative advertising agency focused on brand development, advertising solutions and strategic creative communication."
        canonicalPath="/about"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* =================================================================== */}
      {/* SECTION 1: ABOUT HERO                                               */}
      {/* =================================================================== */}
      <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 border-b border-brand-light-gray/70 overflow-hidden">
        {/* Subtle Architectural Infinity Graphic */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-[620px] opacity-[0.06]" aria-hidden="true">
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
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55 mb-10" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-brand-charcoal font-semibold">About</span>
          </nav>

          <div className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                <span className="w-8 h-[1px] bg-brand-blue" />
                <span>ABOUT INFINITY</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
                Driven by Ideas.{' '}
                <span className="text-brand-blue block">Defined by Creativity.</span>
              </h1>

              <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-xl">
                We are a creative advertising agency combining strategic thinking, original ideas and professional execution to help brands communicate and grow.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-widest text-brand-charcoal/60">
                <Link to="/services" className="inline-flex items-center space-x-1.5 hover:text-brand-blue transition-colors">
                  <span>Our Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-brand-charcoal/20">/</span>
                <Link to="/portfolio" className="inline-flex items-center space-x-1.5 hover:text-brand-blue transition-colors">
                  <span>Selected Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-brand-charcoal/20">/</span>
                <Link to="/clients" className="inline-flex items-center space-x-1.5 hover:text-brand-blue transition-colors">
                  <span>Our Clients</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#F5F6F7]">
                <img
                  src="/assets/editorial/about-editorial.jpg"
                  alt="Curated brand layout boards and tactile material samples at Infinity Advertising studio"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: OUR STORY / WHO WE ARE                                   */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Visual Column */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-[#F5F6F7]">
                  <img
                    src="/assets/editorial/story-production.jpg"
                    alt="Studio production camera and commercial art direction setup at Infinity Advertising"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 text-xs text-brand-charcoal/55">
                  Creative production and visual precision • {COMPANY_INFO.address}
                </p>
              </div>

              {/* Editorial Story Column */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  WHO WE ARE
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-brand-charcoal tracking-tight leading-[1.12]">
                  Understanding Brands. Creating Possibilities.
                </h2>

                <p className="text-base sm:text-lg text-brand-charcoal/85 leading-relaxed">
                  <strong>Infinity Advertising Pvt. Ltd.</strong> is a full-fledged advertising agency involved in creating, planning and handling advertising and promotional strategies to establish clear brand recognition for our clients’ products and services.
                </p>

                <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
                  We combine insight-led marketing strategy with distinctive visual communication—helping organizations articulate their identity, reach target audiences effectively, and build lasting customer loyalty across Nepal.
                </p>

                {/* Highlight List */}
                <div className="pt-4 border-t border-brand-light-gray divide-y divide-brand-light-gray">
                  {highlights.map((item) => (
                    <div key={item.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                      <div className="sm:col-span-4 text-xs sm:text-sm font-bold text-brand-charcoal">
                        {item.label}
                      </div>
                      <div className="sm:col-span-8 text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
                        {item.description}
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
      {/* SECTION 3: OUR PHILOSOPHY                                           */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F6F7] border-y border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Sticky Editorial Heading */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  OUR PHILOSOPHY
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  Creative Thinking. Meaningful Results.
                </h2>
                <p className="text-base text-brand-charcoal/75 leading-relaxed">
                  At Infinity, great design is measured by how effectively it moves a business forward. We align creative imagination with commercial purpose.
                </p>
              </div>

              {/* Right Minimal Index List */}
              <div className="lg:col-span-7 divide-y divide-brand-charcoal/15 border-t border-brand-charcoal/15">
                {philosophyStatements.map((item) => (
                  <div key={item.number} className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-baseline">
                    <div className="col-span-2 sm:col-span-1 text-xs font-mono font-bold text-brand-blue">
                      {item.number}
                    </div>
                    <div className="col-span-10 sm:col-span-11 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold text-brand-charcoal">
                        {item.title}
                      </h3>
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
      {/* SECTION 4: HOW WE THINK                                             */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-4 mb-14">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                HOW WE THINK
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                Strategy Meets Creativity.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-brand-light-gray">
              {thinkingPrinciples.map((principle) => (
                <div
                  key={principle.number}
                  className="p-8 border-r border-b border-brand-light-gray flex flex-col justify-between space-y-8 hover:bg-[#F5F6F7]/70 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-brand-blue">
                      {principle.number}
                    </span>
                    <span className="w-6 h-[1px] bg-brand-charcoal/20" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-brand-charcoal">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: OUR PROCESS                                              */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F6F7] border-y border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-4 mb-16">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                OUR PROCESS
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                Every Great Idea Begins with Understanding.
              </h2>
            </div>
          </Reveal>

          {/* Refined 5-Stage Timeline */}
          <Reveal delay={100}>
            <div className="relative">
              <div className="hidden lg:block absolute top-3.5 left-0 right-0 h-[1px] bg-brand-charcoal/15" aria-hidden="true" />
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 border-l lg:border-l-0 border-brand-charcoal/15 pl-6 lg:pl-0">
                {processStages.map((stage) => (
                  <div key={stage.step} className="relative lg:pt-10">
                    <span
                      className="absolute -left-[29px] top-1 lg:left-0 lg:top-[9px] w-2.5 h-2.5 rounded-full bg-brand-cyan ring-4 ring-[#F5F6F7]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2.5">
                      <div className="text-xs font-mono font-bold text-brand-blue">
                        {stage.step}
                      </div>
                      <h3 className="text-lg font-extrabold tracking-wide text-brand-charcoal">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                        {stage.description}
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
      {/* SECTION 6: OUR PEOPLE                                               */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
              <div className="lg:col-span-6 space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  OUR PEOPLE
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  People Behind the Possibilities.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed">
                  Infinity brings together creative thinkers and dedicated specialists who blend local market awareness with disciplined execution.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Editorial Collaborative Studio Photograph */}
          <Reveal delay={60}>
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-[#F5F6F7]">
              <img
                src="/assets/editorial/people-studio.jpg"
                alt="Infinity Advertising creative strategists and designers reviewing campaign proofs and swatches in studio"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          {/* 6 People Traits in Clean Typographic Grid */}
          <Reveal delay={120}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 pt-4 border-t border-brand-light-gray">
              {peopleTraits.map((trait, index) => (
                <div key={index} className="space-y-2">
                  <h3 className="text-base font-bold text-brand-charcoal">
                    {trait.title}
                  </h3>
                  <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                    {trait.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: SELECTED CLIENTS                                         */}
      {/* =================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F6F7] border-t border-brand-light-gray/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl space-y-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                  SELECTED CLIENTS
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.1]">
                  Relationships That Matter.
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

          <Reveal delay={80}>
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-brand-charcoal/15 bg-white">
              {selectedClients.map((client) => (
                <div
                  key={client.id}
                  className="p-6 sm:p-8 border-r border-b border-brand-charcoal/15 flex flex-col justify-between min-h-[120px] hover:bg-[#F5F6F7]/70 transition-colors"
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] text-brand-charcoal/45 font-medium">
                    {client.category}
                  </span>
                  <div className="text-sm sm:text-base font-bold text-brand-charcoal pt-3">
                    {client.name}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: CLOSING CTA                                              */}
      {/* =================================================================== */}
      <section className="py-24 lg:py-32 bg-brand-charcoal text-white relative overflow-hidden">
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
                Let’s Create Something Meaningful Together.
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Looking for a creative partner who understands your goals? Let’s start a conversation.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-white text-brand-charcoal text-sm font-semibold tracking-tight hover:bg-brand-cyan hover:text-white transition-colors duration-200 group"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full border border-white/30 text-white text-sm font-semibold tracking-tight hover:border-brand-cyan hover:text-brand-cyan transition-colors duration-200"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
