import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalPath = '',
  ogType = 'website'
}) => {
  useEffect(() => {
    const fullTitle = title.includes('Infinity Advertising')
      ? title
      : `${title} | Infinity Advertising Pvt. Ltd.`;
    document.title = fullTitle;

    const updateMetaName = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (tag) {
        tag.setAttribute('content', content);
      } else {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        tag.setAttribute('content', content);
        document.head.appendChild(tag);
      }
    };

    updateMetaName('title', fullTitle);
    updateMetaName('description', description);

    const canonicalUrl = `https://www.infinityadv.com.np${canonicalPath}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (linkCanonical) {
      linkCanonical.setAttribute('href', canonicalUrl);
    }

    const updateMetaProperty = (property: string, content: string) => {
      const tag = document.querySelector(`meta[property="${property}"]`);
      if (tag) {
        tag.setAttribute('content', content);
      }
    };

    updateMetaProperty('og:title', fullTitle);
    updateMetaProperty('og:description', description);
    updateMetaProperty('og:url', canonicalUrl);
    updateMetaProperty('og:type', ogType);

    updateMetaName('twitter:title', fullTitle);
    updateMetaName('twitter:description', description);
    updateMetaName('twitter:url', canonicalUrl);
  }, [title, description, canonicalPath, ogType]);

  return null;
};
