import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
  canonical: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaByName(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }

  tag.content = content;
}

function setMetaByProperty(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }

  tag.content = content;
}

function setCanonical(href: string) {
  let tag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!tag) {
    tag = document.createElement('link');
    tag.rel = 'canonical';
    document.head.appendChild(tag);
  }

  tag.href = href;
}

export function Seo({ title, description, canonical, schema }: SeoProps) {
  useEffect(() => {
    document.title = title;
    setMetaByName('description', description);
    setCanonical(canonical);
    setMetaByProperty('og:title', title);
    setMetaByProperty('og:description', description);
    setMetaByProperty('og:url', canonical);
    setMetaByName('twitter:title', title);
    setMetaByName('twitter:description', description);
  }, [title, description, canonical]);

  return schema ? (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  ) : null;
}
