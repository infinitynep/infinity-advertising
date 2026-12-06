import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight, Search } from 'lucide-react';
import { ARTICLES } from '../data/companyData';
import { SEO } from '../components/SEO';
import { Reveal } from '../components/Reveal';

export const InsightsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const categories = [
    'All',
    'Branding',
    'Advertising',
    'Creative Thinking',
    'Event Management',
    'Industry Insights',
  ];

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="bg-white text-brand-charcoal">
      <SEO
        title="Insights | Ideas, Perspectives & Inspiration — Infinity Advertising"
        description="Explore sample editorial perspectives on branding, creative strategy, integrated advertising, and visual communication from Infinity Advertising Pvt. Ltd."
        canonicalPath="/insights"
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
            <span className="text-brand-charcoal font-semibold">Insights</span>
          </nav>

          <div className="animate-fade-up flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-5">
              <div className="flex items-center space-x-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
                <span className="w-8 h-[1px] bg-brand-blue" />
                <span>INSIGHTS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold text-brand-charcoal tracking-[-0.03em] leading-[1.08]">
                Ideas, Perspectives & Inspiration.
              </h1>

              <p className="text-base sm:text-xl text-brand-charcoal/75 leading-relaxed max-w-2xl">
                Thoughts on creativity, brand communication, strategic planning, and advertising execution.
              </p>
            </div>

            <div className="p-5 bg-[#F2F4F6] border-l-2 border-brand-blue max-w-sm text-xs text-brand-charcoal/75 leading-relaxed">
              <span className="font-bold text-brand-charcoal block mb-1">
                Sample Editorial Archive
              </span>
              The essays below are clearly labeled sample perspectives ready to be updated with future agency publications and news.
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* FEATURED ESSAY & EDITORIAL GRID                                     */}
      {/* =================================================================== */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Article (shown in default unfiltered state) */}
          {featuredArticle && selectedCategory === 'All' && !searchQuery && (
            <Reveal>
              <Link
                to={`/insights/${featuredArticle.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 mb-14 border-b border-brand-light-gray"
              >
                <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden rounded-sm bg-[#F2F4F6] border border-brand-light-gray">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-widest">
                    <span className="text-brand-blue">{featuredArticle.category}</span>
                    <span className="text-brand-charcoal/25">•</span>
                    <span className="text-brand-charcoal/55">{featuredArticle.publishDate}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-charcoal group-hover:text-brand-blue transition-colors leading-[1.15]">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
                    {featuredArticle.summary}
                  </p>

                  <div className="pt-2 inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal border-b border-brand-charcoal pb-1 group-hover:text-brand-blue group-hover:border-brand-blue transition-colors">
                    <span>Read Perspective</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-brand-light-gray">
            <div
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
              role="tablist"
              aria-label="Insight Categories"
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(6);
                    }}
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
                placeholder="Search insights..."
                aria-label="Search insights"
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F2F4F6] border border-brand-light-gray rounded-sm focus:outline-none focus:bg-white focus:border-brand-blue transition-colors"
              />
            </div>
          </div>

          {/* Editorial Articles Grid */}
          {displayedArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {displayedArticles.map((article, index) => (
                <Reveal key={article.id} delay={(index % 3) * 60}>
                  <article className="group flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="block relative aspect-[16/10] overflow-hidden rounded-sm bg-[#F2F4F6] border border-brand-light-gray"
                      >
                        <img
                          src={article.image}
                          alt={article.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        {article.isSample && (
                          <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-brand-charcoal/90 text-white text-[10px] font-semibold uppercase tracking-wider">
                            Sample Content
                          </span>
                        )}
                      </Link>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest">
                          <span className="text-brand-blue">{article.category}</span>
                          <span className="text-brand-charcoal/45 font-mono normal-case tracking-normal">
                            {article.readTime}
                          </span>
                        </div>

                        <h2 className="text-lg font-bold text-brand-charcoal leading-snug">
                          <Link
                            to={`/insights/${article.slug}`}
                            className="hover:text-brand-blue transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h2>

                        <p className="text-sm text-brand-charcoal/70 line-clamp-2 leading-relaxed">
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-brand-light-gray flex items-center justify-between text-xs">
                      <span className="text-brand-charcoal/50">{article.publishDate}</span>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="inline-flex items-center space-x-1 font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
                      >
                        <span>Read More</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-sm text-brand-charcoal/60 border border-brand-light-gray bg-[#F2F4F6]/40">
              No perspectives found matching "{searchQuery}".
            </div>
          )}

          {/* Load More */}
          {visibleCount < filteredArticles.length && (
            <div className="pt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-7 py-3 rounded-full border border-brand-charcoal/25 text-xs font-semibold text-brand-charcoal hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                Load More Perspectives
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;
