import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/ui/Motion';
import { Seo } from '@/components/seo/Seo';
import { PortableTextRenderer } from '@/components/seo/PortableTextRenderer';
import { getBlogPostBySlug, BlogPostSanity } from '@/lib/sanity';

const SITE_URL = 'https://designqurestudio.com';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostSanity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (slug) {
        setLoading(true);
        setError(null);
        try {
          const data = await getBlogPostBySlug(slug);
          setPost(data);
          if (!data) {
            setError(`Post with slug "${slug}" not found`);
          }
        } catch (err) {
          const errorMsg = err instanceof Error ? err.message : 'Failed to fetch post';
          setError(errorMsg);
          console.error('Post fetch error:', err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchPost();
  }, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-paper min-h-screen font-sans flex items-center justify-center">
        <p className="text-ink/50">Loading post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="bg-paper min-h-screen font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Post not found'}</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:text-blue transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={2.5} />
            BACK TO BLOG
          </Link>
        </div>
      </div>
    );
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description || post.title,
    image: post.image?.asset?.url,
    datePublished: post.date,
    author: post.author
      ? {
          '@type': 'Person',
          name: post.author.name,
        }
      : {
          '@type': 'Organization',
          name: 'DesignQure',
        },
    publisher: {
      '@type': 'Organization',
      name: 'DesignQure',
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug.current}`,
  };

  return (
    <div className="bg-paper min-h-screen font-sans">
      <Seo
        title={`${post.title} | DesignQure Blog`}
        description={post.description}
        canonical={`${SITE_URL}/blog/${post.slug.current}`}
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
              {post.category?.title || 'Uncategorized'}
            </span>

            <h1 className="font-display dq-heading-safe font-black text-[clamp(30px,8vw,48px)] uppercase leading-[1.02] tracking-[-0.03em] text-ink mb-4 break-words">
              {post.title}
            </h1>

            <time dateTime={post.date || new Date().toISOString()} className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/50 block mb-8">
              {post.date ? formatDate(post.date) : 'No date'}
            </time>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <div className="w-full aspect-[16/9] border-[2px] border-ink shadow-[6px_6px_0px_#050505] overflow-hidden bg-ink mb-10">
              {post.image?.asset?.url ? (
                <img
                  src={post.image.asset.url}
                  alt={post.title}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-ink/10">
                  <span className="text-ink/30">No featured image</span>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <div className="prose-none">
              {post.content && post.content.length > 0 ? (
                <PortableTextRenderer content={post.content} />
              ) : (
                <p className="text-ink/50">No content available for this post.</p>
              )}
            </div>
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