import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/companyData';
import type { PortfolioProject } from '../types';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';

export const PortfolioPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxProject, setLightboxProject] = useState<PortfolioProject | null>(null);

  const categories = [
    'All',
    'Advertising Campaigns',
    'Digital Campaigns',
    'Event Management',
    'Branding',
    'Photography',
    'Videography',
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Portfolio | Selected Creative Work — Infinity Advertising"
        description="Explore Infinity Advertising Pvt. Ltd.'s creative portfolio featuring verified print and digital advertising campaigns alongside clearly labeled demonstration placeholders."
        canonicalPath="/portfolio"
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
            <span className="text-brand-charcoal font-semibold">Portfolio</span>
          </nav>

          <div className="animate-fade-up flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                <span className="w-8 h-[1px] bg-brand-blue" />
                <span>PORTFOLIO</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
                Ideas Brought to Life.
              </h1>

              <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-2xl">
                Where strategic planning meets creative execution—showcasing verified print and digital campaigns alongside clearly labeled discipline placeholders.
              </p>
            </div>

            <div className="p-5 bg-[#F2F4F6] border-l-2 border-brand-blue max-w-sm text-xs text-brand-charcoal/75 leading-relaxed">
              <span className="font-bold text-brand-charcoal block mb-1">
                Editorial Transparency
              </span>
              Verified agency print and digital archives are shown alongside clearly tagged demonstration placeholders ready to be updated as new work launches.
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CATEGORY FILTERS & EDITORIAL GALLERY                                */}
      {/* =================================================================== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters — Wrap cleanly on all viewports */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-6 mb-12 border-b border-brand-light-gray"
            role="tablist"
            aria-label="Portfolio Categories"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative pb-2 text-xs sm:text-sm font-medium transition-colors ${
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

          {/* Spacious Image-Led Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 60}>
                <article className="group flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    {/* Consistent 4:3 Image Frame */}
                    <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F2F4F6] border border-brand-light-gray">
                      <Link to={`/portfolio/${project.id}`} className="block w-full h-full">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </Link>

                      {/* Lightbox Quick Preview Button */}
                      <button
                        type="button"
                        onClick={() => setLightboxProject(project)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-brand-charcoal opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-brand-blue hover:text-white shadow-sm"
                        aria-label={`Preview ${project.title}`}
                        title="Quick preview"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Honest Demo Placeholder Label */}
                      {project.isDemo && (
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2.5 py-1 bg-brand-charcoal/90 text-white text-[10px] font-semibold uppercase tracking-wider">
                            Demo Placeholder
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Metadata & Title */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-widest text-brand-blue">
                        <span>{project.category}</span>
                        <span className="text-brand-charcoal/45 font-mono normal-case tracking-normal">
                          {project.year}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-brand-charcoal leading-snug">
                        <Link
                          to={`/portfolio/${project.id}`}
                          className="hover:text-brand-blue transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-brand-light-gray flex items-center justify-between text-xs">
                    <span className="text-brand-charcoal/55">{project.client}</span>
                    <Link
                      to={`/portfolio/${project.id}`}
                      className="inline-flex items-center space-x-1 font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
                Have a Project in Mind?
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                Let’s collaborate to craft thoughtful branding, effective campaigns, and memorable creative execution.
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

      {/* =================================================================== */}
      {/* LIGHTBOX MODAL                                                      */}
      {/* =================================================================== */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-50 bg-brand-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative bg-white max-w-4xl w-full rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/95 text-brand-charcoal hover:bg-brand-blue hover:text-white transition-colors shadow-sm"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#F2F4F6] max-h-[65vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-brand-light-gray">
              <div className="space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-brand-blue">
                  {lightboxProject.category} • {lightboxProject.client}
                </div>
                <h3 className="text-lg font-bold text-brand-charcoal">
                  {lightboxProject.title}
                </h3>
              </div>

              <Link
                to={`/portfolio/${lightboxProject.id}`}
                onClick={() => setLightboxProject(null)}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-blue transition-colors shrink-0"
              >
                <span>Open Project Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioPage;
