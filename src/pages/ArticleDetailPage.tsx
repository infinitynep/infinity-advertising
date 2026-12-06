import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, Share2 } from 'lucide-react';
import { ARTICLES } from '../data/companyData';
import { SEO } from '../components/SEO';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-white">
        <h1 className="text-3xl font-extrabold text-brand-charcoal mb-3">
          Perspective Not Found
        </h1>
        <p className="text-sm text-brand-charcoal/70 mb-6">
          The requested insight article could not be located.
        </p>
        <Link
          to="/insights"
          className="px-6 py-3 rounded-full bg-brand-charcoal text-white text-xs font-semibold hover:bg-brand-blue transition-colors"
        >
          Return to Insights
        </Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-white text-brand-charcoal">
      <SEO
        title={`${article.title} — Insights`}
        description={article.summary}
        canonicalPath={`/insights/${article.slug}`}
        ogType="article"
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-brand-light-gray/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <nav
            className="flex items-center space-x-2 text-xs font-medium text-brand-charcoal/55"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/insights" className="hover:text-brand-blue transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-charcoal font-semibold truncate max-w-[180px] sm:max-w-none">
              {article.title}
            </span>
          </nav>

          <Link
            to="/insights"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Insights</span>
          </Link>
        </div>
      </div>

      {/* Article Body */}
      <article className="py-12 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest">
              <span className="text-brand-blue">{article.category}</span>
              <span className="text-brand-charcoal/25">•</span>
              <span className="text-brand-charcoal/55">{article.publishDate}</span>
              <span className="text-brand-charcoal/25">•</span>
              <span className="text-brand-charcoal/55 font-mono normal-case tracking-normal">
                {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-charcoal tracking-tight leading-[1.12]">
              {article.title}
            </h1>

            <div className="flex items-center justify-between py-4 border-y border-brand-light-gray text-xs text-brand-charcoal/65">
              <span>{article.author}</span>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-brand-charcoal hover:text-brand-blue transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-brand-blue" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
                <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </header>

          {/* Featured Visual */}
          <div className="aspect-[16/10] w-full rounded-sm overflow-hidden bg-[#F2F4F6] border border-brand-light-gray">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Lead Summary */}
          <p className="text-lg sm:text-xl text-brand-charcoal font-medium leading-relaxed pl-5 border-l-2 border-brand-blue">
            {article.summary}
          </p>

          {/* Article Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-brand-charcoal/80 leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-brand-light-gray flex flex-wrap gap-2">
            {article.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-[#F2F4F6] text-xs font-medium text-brand-charcoal/75 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Related Perspectives */}
          {relatedArticles.length > 0 && (
            <div className="pt-12 border-t border-brand-light-gray space-y-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
                More Perspectives
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/insights/${rel.slug}`}
                    className="group p-5 bg-[#F2F4F6]/60 hover:bg-[#F2F4F6] border border-brand-light-gray rounded-sm flex flex-col justify-between space-y-4 transition-colors"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-blue block">
                        {rel.category}
                      </span>
                      <h3 className="text-sm font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center space-x-1 text-xs font-semibold text-brand-charcoal">
                      <span>Read</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default ArticleDetailPage;
