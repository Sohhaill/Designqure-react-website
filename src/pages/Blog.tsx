import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Motion';
import { Seo } from '@/components/seo/Seo';
import { getAllBlogPosts, BlogPostSanity } from '@/lib/sanity';

const SITE_URL = 'https://designqurestudio.com';

const BLOG_TITLE = 'Blog | Website Design, Shopify & E-Commerce Insights — DesignQure';
const BLOG_DESCRIPTION =
  'Practical articles on website design, Shopify store development, and e-commerce strategy from the DesignQure team.';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function Blog() {
  const [posts, setPosts] = useState<BlogPostSanity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAllBlogPosts();
        setPosts(data);
        if (data.length === 0) {
          console.warn('No blog posts returned from Sanity');
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to fetch posts';
        setError(errorMsg);
        console.error('Blog fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'DesignQure Blog',
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      image: post.image.asset.url,
      datePublished: post.date,
      url: `${SITE_URL}/blog/${post.slug.current}`,
    })),
  };

  return (
    <div className="bg-paper min-h-screen font-sans">
      <Seo
        title={BLOG_TITLE}
        description={BLOG_DESCRIPTION}
        canonical={`${SITE_URL}/blog`}
        schema={blogSchema}
      />

      {/* HEADER */}
      <section className="pt-[100px] md:pt-[140px] pb-12 md:pb-16 px-4 md:px-8 lg:px-10 border-b-[2px] border-ink hero-grid">
        <div className="max-w-[1180px] mx-auto w-full">
          <Reveal direction="up">
            <div className="inline-flex font-mono text-[9px] md:text-[10px] uppercase tracking-[0.1em] bg-lime text-ink px-[10px] py-[6px] mb-6 font-bold -rotate-[4deg] shadow-[2px_2px_0px_#050505] origin-bottom-left">
              THE BLOG
            </div>
            <h1 className="font-display dq-heading-safe font-black text-[clamp(40px,11vw,64px)] md:text-[clamp(56px,7vw,84px)] uppercase leading-[0.9] tracking-[-0.05em] text-ink max-w-3xl break-words">
              WEBSITE DESIGN & SHOPIFY INSIGHTS
            </h1>
            <p className="font-sans text-[15px] md:text-[18px] font-medium leading-[1.5] text-ink/70 max-w-xl mt-5">
              Practical notes on website design, Shopify development, and building a site that actually converts.
            </p>
          </Reveal>
        </div>
      </section>

      {/* GRID */}
      <section className="py-16 md:py-20 px-4 md:px-8 lg:px-10">
        <div className="max-w-[1180px] mx-auto w-full">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-ink/50">Loading blog posts...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 bg-red-50 border border-red-200 rounded p-4">
              <p className="text-red-700">Error loading posts: {error}</p>
              <p className="text-red-600 text-sm mt-2">Check browser console for details</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-ink/50">No blog posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {posts.map((post, index) => (
                <Reveal key={post._id} direction="up" delay={(index % 3) * 0.1} className="h-full">
                  <Link
                    to={`/blog/${post.slug.current}`}
                    className="group flex flex-col h-full border-[2px] border-ink bg-[#F5F4EF] shadow-[6px_6px_0px_#050505] hover:shadow-[3px_3px_0px_#050505] hover:-translate-y-0.5 hover:translate-x-0.5 transition-all no-underline"
                  >
                    {/* Image */}
                    <div className="w-full aspect-[4/3] border-b-[2px] border-ink overflow-hidden bg-ink relative">
                      {post.image?.asset?.url ? (
                        <img
                          src={post.image.asset.url}
                          alt={post.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-ink/10">
                          <span className="text-ink/30 text-sm">No image</span>
                        </div>
                      )}
                      {post.category && (
                        <div className="absolute top-3 left-3">
                          <span className="font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-widest bg-orange text-ink px-2 py-1 border-[2px] border-ink shadow-[2px_2px_0px_#050505]">
                            {post.category.title}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex flex-col flex-grow p-5 md:p-6">
                      {post.date && (
                        <time
                          dateTime={post.date}
                          className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-ink/50 mb-2"
                        >
                          {formatDate(post.date)}
                        </time>
                      )}
                      <h2 className="font-display text-[20px] md:text-[22px] font-bold uppercase leading-[1.05] tracking-tight text-ink mb-2">
                        {post.title}
                      </h2>
                      {post.description && (
                        <p className="font-sans text-[13.5px] md:text-[14.5px] font-medium leading-[1.5] text-ink/70 flex-grow">
                          {post.description}
                        </p>
                      )}
                      <div className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-ink flex items-center mt-4 group-hover:text-blue transition-colors">
                        READ ARTICLE
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2.5}
                          className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}