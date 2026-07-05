import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/ui/Motion';
import { Seo } from '@/components/seo/Seo';
import { blogPosts } from '@/data/blogPosts';

const SITE_URL = 'https://designqurestudio.com';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Splits content into paragraphs and renders **bold** mini-headings as <h2>
function renderContent(content: string) {
  return content.split('\n\n').map((block, i) => {
    const boldMatch = block.match(/^\*\*(.+)\*\*$/);
    if (boldMatch) {
      return (
        <h2
          key={i}
          className="font-display text-[22px] md:text-[26px] font-bold uppercase tracking-tight text-ink mt-8 mb-3 first:mt-0"
        >
          {boldMatch[1]}
        </h2>
      );
    }
    return (
      <p key={i} className="font-sans text-[16px] md:text-[17px] leading-[1.7] text-ink/85 mb-5">
        {block}
      </p>
    );
  });
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'DesignQure',
    },
    publisher: {
      '@type': 'Organization',
      name: 'DesignQure',
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <div className="bg-paper min-h-screen font-sans">
      <Seo
        title={`${post.title} | DesignQure Blog`}
        description={post.description}
        canonical={`${SITE_URL}/blog/${post.slug}`}
        schema={articleSchema}
      />

      <article className="pt-[100px] md:pt-[140px] pb-20 md:pb-28 px-4 md:px-8 lg:px-10">
        <div className="max-w-[760px] mx-auto w-full">
          <Reveal direction="up">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink/60 hover:text-ink transition-colors mb-8"
            >
              <ArrowLeft size={14} strokeWidth={2.5} />
              BACK TO BLOG
            </Link>

            <span className="inline-flex font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-orange text-ink px-2 py-1 border-[2px] border-ink shadow-[2px_2px_0px_#050505] mb-5">
              {post.category}
            </span>

            <h1 className="font-display dq-heading-safe font-black text-[clamp(30px,8vw,48px)] uppercase leading-[1.02] tracking-[-0.03em] text-ink mb-4 break-words">
              {post.title}
            </h1>

            <time dateTime={post.date} className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/50 block mb-8">
              {formatDate(post.date)}
            </time>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <div className="w-full aspect-[16/9] border-[2px] border-ink shadow-[6px_6px_0px_#050505] overflow-hidden bg-ink mb-10">
              <img
                src={post.image}
                alt={post.alt}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <div className="prose-none">{renderContent(post.content)}</div>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <div className="border-t-[2px] border-ink mt-12 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <p className="font-display text-[20px] md:text-[24px] font-bold uppercase tracking-tight text-ink">
                Need a website that actually converts?
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center font-mono text-[11px] font-bold uppercase tracking-wider bg-ink text-lime border-[2px] border-ink h-[48px] px-6 hover:bg-[#1A1A1A] transition-colors shadow-[4px_4px_0px_#050505] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none w-fit shrink-0"
              >
                START A PROJECT
              </Link>
            </div>
          </Reveal>
        </div>
      </article>
    </div>
  );
}