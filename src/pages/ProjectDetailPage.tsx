import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/companyData';
import { SEO } from '../components/SEO';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const projectIndex = PORTFOLIO_PROJECTS.findIndex((p) => p.id === id);
  const project = PORTFOLIO_PROJECTS[projectIndex];

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-white">
        <h1 className="text-3xl font-extrabold text-brand-charcoal mb-3">
          Project Not Found
        </h1>
        <p className="text-sm text-brand-charcoal/70 mb-6">
          The requested portfolio entry could not be located.
        </p>
        <Link
          to="/portfolio"
          className="px-6 py-3 rounded-full bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? PORTFOLIO_PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PORTFOLIO_PROJECTS.length - 1 ? PORTFOLIO_PROJECTS[projectIndex + 1] : null;

  const allImages = [project.image, ...(project.additionalImages || [])];
  const displayImage = selectedImage && allImages.includes(selectedImage) ? selectedImage : project.image;

  return (
    <div className="min-h-screen bg-white text-brand-charcoal">
      <SEO
        title={`${project.title} — Portfolio`}
        description={project.summary}
        canonicalPath={`/portfolio/${project.id}`}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-brand-light-gray/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <nav
            className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/portfolio" className="hover:text-brand-blue transition-colors">
              Portfolio
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-charcoal font-semibold truncate max-w-[180px] sm:max-w-none">
              {project.title}
            </span>
          </nav>

          <Link
            to="/portfolio"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>

      {/* Main Showcase */}
      <article className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Title Header */}
          <header className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest">
              <span className="text-brand-blue">{project.category}</span>
              <span className="text-brand-charcoal/25">•</span>
              <span className="text-brand-charcoal/65">
                {project.isDemo ? 'Demo Placeholder' : 'Verified Archive'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.12]">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-brand-charcoal/65 pt-1">
              <span>
                Client / Context:{' '}
                <strong className="text-brand-charcoal font-semibold">{project.client}</strong>
              </span>
              {project.year && (
                <span>
                  Year / Classification:{' '}
                  <strong className="text-brand-charcoal font-semibold">{project.year}</strong>
                </span>
              )}
            </div>
          </header>

          {/* Image Stage */}
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden bg-[#F2F4F6] border border-brand-light-gray flex items-center justify-center">
              <img
                src={displayImage}
                alt={project.title}
                className="w-full h-full object-contain"
              />
            </div>

            {allImages.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-24 h-16 rounded-sm overflow-hidden border transition-all shrink-0 ${
                      displayImage === img
                        ? 'border-brand-blue ring-1 ring-brand-blue'
                        : 'border-brand-light-gray opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${project.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Narrative Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-brand-light-gray items-start">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
                  Project Overview
                </h2>
                <p className="text-base sm:text-lg text-brand-charcoal/85 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-brand-light-gray">
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-brand-charcoal">Objective</h3>
                  <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-brand-charcoal">Creative Approach</h3>
                  <p className="text-sm text-brand-charcoal/70 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 p-7 bg-[#F2F4F6] border border-brand-light-gray rounded-sm space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-charcoal/60">
                Scope & Deliverables
              </div>
              <ul className="divide-y divide-brand-charcoal/10 text-sm text-brand-charcoal">
                {project.deliverables.map((del, dIdx) => (
                  <li key={dIdx} className="py-2.5">
                    {del}
                  </li>
                ))}
              </ul>
              <Link
                to={`/contact?service=${encodeURIComponent(project.category)}&project=${encodeURIComponent(project.title)}`}
                className="w-full inline-flex items-center justify-center space-x-2 py-3.5 px-5 rounded-full bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
              >
                <span>Inquire About Similar Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </aside>
          </div>

          {/* Previous / Next Navigation */}
          <div className="pt-10 border-t border-brand-light-gray flex items-center justify-between gap-4">
            {prevProject ? (
              <Link
                to={`/portfolio/${prevProject.id}`}
                className="inline-flex items-center space-x-2 text-xs font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[160px] sm:max-w-xs">{prevProject.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.id}`}
                className="inline-flex items-center space-x-2 text-xs font-semibold text-brand-charcoal hover:text-brand-blue transition-colors ml-auto"
              >
                <span className="truncate max-w-[160px] sm:max-w-xs">{nextProject.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProjectDetailPage;
