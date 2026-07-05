import * as React from 'react';
import { useLayoutEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  LayoutGrid,
  MoveRight,
  MousePointer2,
  Rows3,
  Smartphone,
  Waypoints,
} from 'lucide-react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Reveal, useMotionMode } from '@/components/ui/Motion';
import { forceScrollTop } from '@/lib/scroll';
import { Seo } from '@/components/seo/Seo';
import {
  getServicePortfolioProjects,
  servicePages,
  type ServicePageData,
  type ServicePageSlug,
} from '@/data/servicePages';

const SITE_URL = 'https://designqurestudio.com';

function contactHref(page: ServicePageData) {
  const params = new URLSearchParams({
    service: 'website-audit',
    leadSource: page.eyebrow,
  });

  return `/?${params.toString()}#contact`;
}

function buildSchema(page: ServicePageData) {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.serviceType,
    description: page.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'DesignQure',
      url: SITE_URL,
    },
    areaServed: ['United States', 'United Kingdom', 'Canada'],
    serviceType: page.serviceType,
    url: `${SITE_URL}${page.path}`,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.eyebrow,
        item: `${SITE_URL}${page.path}`,
      },
    ],
  };

  return [serviceSchema, faqSchema, breadcrumbSchema];
}

function SafeHeadingText({ text }: { text: string }) {
  const parts = text.split('E-Commerce');

  if (parts.length === 1) {
    return <>{text}</>;
  }

  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 && <span className="whitespace-nowrap">E-Commerce</span>}
        </span>
      ))}
    </>
  );
}

function HeroVisual({ concept }: { concept: ServicePageData['heroConcept'] }) {
  const labels =
    concept === 'startup'
      ? ['IDEA', 'TRUST', 'CTA', 'LAUNCH']
      : concept === 'ecommerce'
        ? ['TRUST', 'PRODUCT', 'PROOF', 'CHECKOUT']
        : ['OLD SITE', 'STRUCTURE', 'TRUST', 'ACTION'];

  return (
    <div className="relative min-h-[300px] md:min-h-[420px] w-full">
      <div className="absolute inset-x-4 top-8 h-[240px] md:h-[300px] bg-muted border-[2px] border-ink shadow-[10px_10px_0px_#050505] rotate-[-4deg]" />
      <div className="absolute inset-x-0 top-0 h-[270px] md:h-[340px] bg-[#F8F7F1] border-[2px] border-ink shadow-[14px_14px_0px_#050505] p-5 md:p-7 rotate-[2deg] transition-transform duration-300 hover:rotate-0 hover:translate-y-1">
        <div className="grid grid-cols-2 gap-3 h-full">
          {labels.map((label, index) => (
            <div
              key={label}
              className={`border-[2px] border-ink p-3 md:p-4 flex flex-col justify-between shadow-[4px_4px_0px_#050505] motion-safe:animate-[service-card-in_420ms_ease-out_both] ${
                index === 0 ? 'bg-orange text-ink' : index === 1 ? 'bg-lime text-ink' : index === 2 ? 'bg-blue text-white' : 'bg-ink text-lime'
              }`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-wider">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-[18px] md:text-[24px] uppercase leading-none tracking-[-0.03em]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-1 left-6 md:left-10 bg-paper border-[2px] border-ink px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[4px_4px_0px_#050505] -rotate-[3deg]">
        Built for sharper first impressions
      </div>
    </div>
  );
}

function SectionHeader({ label, title, body }: { label: string; title: string; body?: string }) {
  return (
    <div className="mb-8 md:mb-10 border-b-[2px] border-ink pb-6">
      <div className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.12em] text-ink/55 mb-3">
        {label}
      </div>
      <h2 className="font-display dq-heading-safe font-black text-[clamp(32px,9vw,54px)] md:text-[clamp(44px,6vw,72px)] uppercase leading-[0.9] tracking-[-0.055em] text-ink max-w-4xl">
        {title}
      </h2>
      {body && (
        <p className="font-sans text-[15px] md:text-[18px] leading-[1.5] font-medium text-ink/75 max-w-3xl mt-5">
          {body}
        </p>
      )}
    </div>
  );
}

function CardGrid({ items, accent = 'mixed' }: { items: string[]; accent?: 'mixed' | 'paper' }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {items.map((item, index) => (
        <Reveal key={item} direction={index % 2 === 0 ? 'up' : 'left'} delay={index * 0.03}>
          <article
            className={`min-h-[132px] border-[2px] border-ink p-5 md:p-6 shadow-[6px_6px_0px_#050505] transition-transform duration-200 hover:-translate-y-1 hover:translate-x-1 hover:shadow-[3px_3px_0px_#050505] ${
              accent === 'paper'
                ? 'bg-[#F8F7F1]'
                : index % 5 === 0
                  ? 'bg-lime'
                  : index % 5 === 1
                    ? 'bg-paper'
                    : index % 5 === 2
                      ? 'bg-orange'
                      : index % 5 === 3
                        ? 'bg-[#F8F7F1]'
                        : 'bg-blue text-white'
            }`}
          >
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-70 mb-5">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="font-display text-[20px] md:text-[24px] uppercase leading-[0.95] tracking-[-0.035em]">
              {item}
            </h3>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// BentoFeatureGrid — asymmetric brutalist bento variant of CardGrid.
// Used only on the website-redesign service page's "what we do" section.
// Layout/tone/icon per card are positional (this variant always renders the
// same 7 solution.cards strings for that one page), so no service-page data
// needs to change. Falls back to CardGrid if the item count ever drifts.
// ---------------------------------------------------------------------------
const BENTO_AREAS = [
  'dq-bento-1',
  'dq-bento-2',
  'dq-bento-3',
  'dq-bento-4',
  'dq-bento-5',
  'dq-bento-6',
  'dq-bento-7',
];

// Desktop slide-in direction per card: 01 lower-left, 02 top, 03 right,
// 04 left, 05 bottom, 06 right, 07 lower-left.
const BENTO_OFFSETS: Array<{ x: number; y: number }> = [
  { x: -26, y: 22 },
  { x: 0, y: -28 },
  { x: 28, y: 0 },
  { x: -28, y: 0 },
  { x: 0, y: 28 },
  { x: 28, y: 0 },
  { x: -26, y: 22 },
];

const BENTO_TONE = [
  { wrap: 'bg-[#F8F7F1] text-ink', icon: 'bg-ink text-paper' },
  { wrap: 'bg-[#F8F7F1] text-ink', icon: 'bg-ink text-paper' },
  { wrap: 'bg-orange text-ink', icon: 'bg-ink text-orange' },
  { wrap: 'bg-[#F8F7F1] text-ink', icon: 'bg-ink text-paper' },
  { wrap: 'bg-blue text-white', icon: 'bg-ink text-blue' },
  { wrap: 'bg-lime text-ink', icon: 'bg-ink text-lime' },
  { wrap: 'bg-[#F8F7F1] text-ink', icon: 'bg-ink text-paper' },
];

const BENTO_ICONS = [Rows3, Waypoints, BadgeCheck, LayoutGrid, Smartphone, MoveRight, MousePointer2];

const BENTO_MIN_HEIGHT = [
  'min-h-[180px] lg:min-h-0',
  'min-h-[140px] lg:min-h-0',
  'min-h-[140px] lg:min-h-0',
  'min-h-[140px] lg:min-h-0',
  'min-h-[150px] lg:min-h-0',
  'min-h-[110px] lg:min-h-0',
  'min-h-[140px] lg:min-h-0',
];

function BentoFeatureGrid({ items }: { items: string[] }) {
  const { shouldReduceMotion, isMobile } = useMotionMode();

  if (items.length !== 7) {
    return <CardGrid items={items} />;
  }

  return (
    <div className="dq-bento flex flex-col gap-4 md:gap-5 lg:gap-5">
      <style>{`
        @media (min-width: 1024px) {
          .dq-bento {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-template-rows: minmax(150px, auto) minmax(150px, auto) minmax(150px, auto) auto;
            grid-template-areas:
              "dq-bento-1 dq-bento-1 dq-bento-2 dq-bento-3"
              "dq-bento-1 dq-bento-1 dq-bento-4 dq-bento-3"
              "dq-bento-5 dq-bento-5 dq-bento-5 dq-bento-7"
              "dq-bento-6 dq-bento-6 dq-bento-6 dq-bento-6";
          }
        }
      `}</style>
      {items.map((item, index) => {
        const Icon = BENTO_ICONS[index];
        const tone = BENTO_TONE[index];
        const offset = BENTO_OFFSETS[index];
        const xInit = shouldReduceMotion ? 0 : isMobile ? 0 : offset.x;
        const yInit = shouldReduceMotion ? 0 : isMobile ? 10 : offset.y;

        return (
          <motion.article
            key={item}
            initial={{ opacity: 1, x: xInit, y: yInit }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: isMobile ? 0.32 : 0.5,
                    delay: isMobile ? Math.min(index * 0.03, 0.08) : index * 0.05,
                    ease: [0.25, 0.1, 0.25, 1.0],
                  }
            }
            style={{ gridArea: BENTO_AREAS[index] }}
            className={`group relative border-[2px] border-ink p-5 md:p-6 flex flex-col justify-between shadow-[6px_6px_0px_#050505] transition-transform duration-200 hover:-translate-y-1 hover:translate-x-1 hover:shadow-[3px_3px_0px_#050505] ${BENTO_MIN_HEIGHT[index]} ${tone.wrap}`}
          >
            <div className="flex items-start justify-between mb-6 lg:mb-8">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`w-9 h-9 md:w-10 md:h-10 border-[2px] border-ink flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone.icon}`}
                aria-hidden="true"
              >
                <Icon size={16} strokeWidth={2.5} />
              </span>
            </div>
            <h3
              className={`font-display dq-heading-safe uppercase leading-[1.05] tracking-[-0.03em] ${
                index === 0 ? 'text-[24px] md:text-[28px] lg:text-[32px]' : 'text-[20px] md:text-[22px]'
              }`}
            >
              {item}
            </h3>
          </motion.article>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ShopifyProblemWall — staged "scroll wall" variant of CardGrid, inspired by
// the 21st.dev Scroll Portrait Wall pattern (cards take the place of
// portraits). Desktop (>=1024px, motion allowed): a pinned viewport-height
// stage with a large centered title and 7 absolutely-positioned cards of
// varied size/color/rotation whose x/y/scale/rotate/opacity are driven by
// the section's scroll progress via motion's useScroll/useTransform —
// already a project dependency, no GSAP added. Mobile or reduced-motion: a
// plain static stacked list, fully readable, no absolute positioning.
// Falls back to CardGrid if the item count ever drifts from 7.
// ---------------------------------------------------------------------------
interface WallCardConfig {
  pos: React.CSSProperties;
  tone: string;
  size: 'lg' | 'md';
  x: [number, number, number];
  y: [number, number, number];
  scale: [number, number, number];
  rotate: [number, number, number];
}

// Card 01: large, left, above center. Card 02: top right. Card 03: lower
// right (orange). Card 04: lower left. Card 05: bottom/center-left (blue).
// Card 06: right side, rotated. Card 07: large, bottom foreground (lime).
const WALL_LAYOUT: WallCardConfig[] = [
  {
    pos: { left: '2%', top: '12%', width: '300px' },
    tone: 'bg-[#F8F7F1] text-ink',
    size: 'lg',
    x: [-120, 0, 40],
    y: [100, 0, -50],
    scale: [0.65, 1, 0.92],
    rotate: [-6, -2, 1],
  },
  {
    pos: { right: '6%', top: '6%', width: '230px' },
    tone: 'bg-[#F8F7F1] text-ink',
    size: 'md',
    x: [110, 0, -30],
    y: [-90, 0, 40],
    scale: [0.7, 1, 0.9],
    rotate: [7, 3, -2],
  },
  {
    pos: { right: '4%', bottom: '14%', width: '250px' },
    tone: 'bg-orange text-ink',
    size: 'md',
    x: [130, 0, -50],
    y: [110, 0, -30],
    scale: [0.65, 1, 0.88],
    rotate: [8, -3, 2],
  },
  {
    pos: { left: '8%', bottom: '10%', width: '230px' },
    tone: 'bg-[#F8F7F1] text-ink',
    size: 'md',
    x: [-110, 0, 30],
    y: [100, 0, -40],
    scale: [0.68, 1, 0.9],
    rotate: [-7, 2, -1],
  },
  {
    pos: { left: '36%', bottom: '4%', width: '260px' },
    tone: 'bg-blue text-white',
    size: 'md',
    x: [-40, 0, 60],
    y: [140, 0, -60],
    scale: [0.6, 1, 0.85],
    rotate: [3, -2, 4],
  },
  {
    pos: { right: '16%', top: '42%', width: '220px' },
    tone: 'bg-[#F8F7F1] text-ink',
    size: 'md',
    x: [120, 0, -40],
    y: [10, 0, -30],
    scale: [0.7, 1, 0.9],
    rotate: [10, -6, -2],
  },
  {
    pos: { left: '28%', bottom: '3%', width: '320px' },
    tone: 'bg-lime text-ink',
    size: 'lg',
    x: [40, 0, -60],
    y: [150, 0, -40],
    scale: [0.65, 1, 0.9],
    rotate: [4, 0, -3],
  },
];

function WallStageCard({
  item,
  index,
  cfg,
  scrollYProgress,
}: {
  item: string;
  index: number;
  cfg: WallCardConfig;
  scrollYProgress: MotionValue<number>;
}) {
  const x = useTransform(scrollYProgress, [0, 0.5, 1], cfg.x);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], cfg.y);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], cfg.scale);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], cfg.rotate);

  return (
    <div style={{ ...cfg.pos, position: 'absolute' }}>
      <motion.article
        style={{ x, y, scale, rotate }}
        className={`border-[2px] border-ink p-4 md:p-5 shadow-[8px_8px_0px_#050505] ${cfg.tone}`}
      >
        <span className="font-mono text-[9px] md:text-[10px] font-bold uppercase tracking-wider opacity-60">
          Problem {String(index + 1).padStart(2, '0')}
        </span>
        <h3
          className={`font-display dq-heading-safe uppercase leading-[1.05] tracking-[-0.03em] mt-3 ${
            cfg.size === 'lg' ? 'text-[22px] lg:text-[26px]' : 'text-[16px] lg:text-[18px]'
          }`}
        >
          {item}
        </h3>
      </motion.article>
    </div>
  );
}

// Normal-flow scroll collage. The stage stays in the document flow (no
// position:fixed, no tall empty spacer, no JS visibility toggle) so there is
// no blank gap and no pop-in/pop-out — every card is always present in the
// DOM and only its transform is tied, continuously, to how far the stage has
// travelled through the viewport. `useScroll(target, ['start end','end
// start'])` reads native scroll position (reliable here, unlike CSS
// sticky/fixed which this page's overflow-x guards break). The big title
// drifts slower than scroll (a light parallax) so it lingers near centre,
// giving a pinned-ish feel without actually pinning.
function DesktopWallStage({ items }: { items: string[] }) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <div ref={stageRef} className="relative h-[86vh] min-h-[600px]">
      <motion.div
        style={{ y: titleY }}
        className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center px-6 select-none pointer-events-none"
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-ink/45 mb-4">
          Where Shoppers Drop Off
        </span>
        <h2 className="font-display dq-heading-safe font-black uppercase leading-[0.85] tracking-[-0.05em] text-ink text-[clamp(48px,9vw,150px)]">
          THE PROBLEM
          <br />
          WALL
        </h2>
      </motion.div>

      <div className="relative z-10 w-full h-full max-w-[1320px] mx-auto px-6">
        {items.map((item, index) => (
          <WallStageCard key={item} item={item} index={index} cfg={WALL_LAYOUT[index]} scrollYProgress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

// Mobile / reduced-motion fallback: plain stacked list, simple whileInView
// fade + slide-up, matching the project's existing Reveal convention
// (initial opacity stays at 1 — content is never hidden if motion fails).
function ProblemStackStatic({ items, shouldReduceMotion }: { items: string[]; shouldReduceMotion: boolean }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
      {items.map((item, index) => (
        <motion.article
          key={item}
          initial={{ opacity: 1, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.28, delay: Math.min(index * 0.03, 0.08), ease: [0.25, 0.1, 0.25, 1.0] }
          }
          className="border-[2px] border-ink bg-[#F8F7F1] p-5 shadow-[6px_6px_0px_#050505]"
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/55">
            Problem {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display dq-heading-safe uppercase text-[19px] leading-[1.05] tracking-[-0.03em] mt-3">
            {item}
          </h3>
        </motion.article>
      ))}
    </div>
  );
}

// Local breakpoint check matched exactly to the desktop stage's lg (1024px)
// threshold — kept independent of useMotionMode's 767px isMobile flag so the
// JS-decided layout and the visual breakpoint can never disagree (which
// would otherwise risk both layouts being skipped between 768-1023px).
function useIsDesktopWallWidth() {
  const [isDesktop, setIsDesktop] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  React.useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

function ShopifyProblemWall({ items }: { items: string[] }) {
  const { shouldReduceMotion } = useMotionMode();
  const isDesktopWidth = useIsDesktopWallWidth();

  if (items.length !== 7) {
    return <CardGrid items={items} accent="paper" />;
  }

  const useWallLayout = isDesktopWidth && !shouldReduceMotion;

  return (
    <div className="mt-10 md:mt-14">
      {useWallLayout ? (
        <DesktopWallStage items={items} />
      ) : (
        <ProblemStackStatic items={items} shouldReduceMotion={shouldReduceMotion} />
      )}
    </div>
  );
}

function ProcessSteps({ page }: { page: ServicePageData }) {
  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-5">
      {page.process.steps.map((step, index) => (
        <Reveal key={step.title} direction="up" delay={index * 0.04}>
          <article className="relative bg-[#F8F7F1] border-[2px] border-ink p-5 md:p-6 min-h-[240px] shadow-[8px_8px_0px_#050505] transition-transform duration-200 hover:-translate-y-1">
            <div className="w-12 h-12 border-[2px] border-ink bg-lime flex items-center justify-center font-mono text-[14px] font-bold shadow-[3px_3px_0px_#050505] mb-8">
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="font-display text-[25px] md:text-[30px] uppercase leading-none tracking-[-0.04em] text-ink mb-4">
              {step.title}
            </h3>
            <p className="font-sans text-[14px] md:text-[15px] leading-[1.5] font-medium text-ink/75">
              {step.body}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function PortfolioPreview({ page }: { page: ServicePageData }) {
  const projects = getServicePortfolioProjects(page);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map(({ displayTitle, project }) => {
        const CardContent = (
          <article className="group bg-[#F8F7F1] border-[2px] border-ink p-3 shadow-[8px_8px_0px_#050505] transition-transform duration-200 hover:-translate-y-1 hover:translate-x-1">
            <div className="aspect-[16/10] border-[2px] border-ink bg-muted overflow-hidden mb-5">
              {project?.image ? (
                <img
                  src={project.image}
                  alt={project.alt || displayTitle}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-mono text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Preview
                </div>
              )}
            </div>
            <div className="px-1 pb-2">
              <h3 className="font-display text-[26px] md:text-[32px] uppercase leading-none tracking-[-0.045em] text-ink">
                {displayTitle}
              </h3>
              <p className="font-sans text-[14px] md:text-[15px] leading-[1.45] font-medium text-ink/70 mt-3">
                {project?.description || 'Portfolio preview'}
              </p>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink flex items-center mt-5">
                {project?.link ? 'Explore project' : 'Preview item'} <ArrowUpRight size={14} className="ml-1" />
              </div>
            </div>
          </article>
        );

        return project?.link ? (
          <a key={displayTitle} href={project.link} target="_blank" rel="noopener noreferrer">
            {CardContent}
          </a>
        ) : (
          <div key={displayTitle}>{CardContent}</div>
        );
      })}
    </div>
  );
}

function RelatedServices({ page }: { page: ServicePageData }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {page.related.links.map((link, index) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={forceScrollTop}
          className={`border-[2px] border-ink p-5 md:p-6 font-display text-[26px] md:text-[34px] uppercase leading-none tracking-[-0.045em] shadow-[6px_6px_0px_#050505] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[3px_3px_0px_#050505] transition-transform ${
            index % 2 === 0 ? 'bg-ink text-lime' : 'bg-lime text-ink'
          }`}
        >
          {link.label} <ArrowRight size={24} className="inline ml-2" />
        </Link>
      ))}
    </div>
  );
}

function ServiceFAQ({ page }: { page: ServicePageData }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <SectionHeader label="FAQ" title={page.faq.h2} />
      </div>
      <div className="lg:col-span-3 flex flex-col border-t-[2px] border-ink">
        {page.faq.items.map((item, index) => (
          <article key={item.question} className="border-b-[2px] border-ink py-6">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink/45 mb-3">
              Question {String(index + 1).padStart(2, '0')}
            </div>
            <h3 className="font-display text-[20px] md:text-[26px] uppercase leading-[1] tracking-[-0.035em] text-ink mb-3">
              {item.question}
            </h3>
            <p className="font-sans text-[14px] md:text-[16px] leading-[1.55] font-medium text-ink/75">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function FinalCTA({ page }: { page: ServicePageData }) {
  return (
    <section className="bg-ink text-paper py-16 md:py-20 px-4 md:px-8 lg:px-10 border-t-[2px] border-lime">
      <div className="max-w-[1180px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div>
          <h2 className="font-display dq-heading-safe font-black text-[clamp(38px,11vw,78px)] uppercase leading-[0.88] tracking-[-0.06em] max-w-3xl">
            {page.finalCta.h2}
          </h2>
          <p className="font-sans text-[16px] md:text-[19px] leading-[1.45] font-medium text-paper/75 mt-5 max-w-xl">
            {page.finalCta.body}
          </p>
        </div>
        <Link
          to={contactHref(page)}
          className="inline-flex items-center justify-center bg-lime text-ink border-[2px] border-lime h-[54px] px-7 md:px-9 font-mono text-[12px] md:text-[13px] font-bold uppercase tracking-wider shadow-[5px_5px_0px_#245BFF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-transform w-fit"
        >
          Get Free Diagnosis <ArrowRight size={16} strokeWidth={3} className="ml-2" />
        </Link>
      </div>
    </section>
  );
}

export function ServicePage() {
  const { slug } = useParams();
  const page = servicePages[slug as ServicePageSlug];

  useLayoutEffect(() => {
    if (window.location.hash) return;

    const resetScroll = () => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };
    const frame = window.requestAnimationFrame(resetScroll);
    const timeouts = [0, 80, 240, 520].map((delay) => window.setTimeout(resetScroll, delay));
    resetScroll();

    return () => {
      window.cancelAnimationFrame(frame);
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, [slug]);

  if (!page) {
    return <Navigate to="/" replace />;
  }

  const canonical = `${SITE_URL}${page.path}`;
  const schema = buildSchema(page);

  return (
    <article className="bg-paper text-ink overflow-hidden">
      <Seo title={page.seoTitle} description={page.metaDescription} canonical={canonical} schema={schema} />

      <section className="relative hero-grid px-4 md:px-8 lg:px-10 pt-16 md:pt-24 lg:pt-28 pb-16 md:pb-24 border-b-[2px] border-ink overflow-hidden">
        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <div className="inline-flex bg-orange text-ink border-[2px] border-ink px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[3px_3px_0px_#050505] -rotate-[3deg] mb-7">
                {page.eyebrow}
              </div>
            </Reveal>
            <Reveal direction="up" delay={0.04}>
              <h1 className="font-display dq-heading-safe font-black text-[clamp(42px,12vw,76px)] md:text-[clamp(64px,8vw,108px)] uppercase leading-[0.86] tracking-[-0.065em] text-ink max-w-full">
                <SafeHeadingText text={page.h1} />
              </h1>
            </Reveal>
            <Reveal direction="up" delay={0.06}>
              <p className="font-sans text-[16px] md:text-[20px] leading-[1.45] font-medium text-ink/85 mt-7 max-w-2xl">
                {page.heroIntro}
              </p>
              <p className="font-mono text-[11px] md:text-[12px] uppercase tracking-wider font-bold text-ink/55 mt-5 max-w-xl leading-[1.6]">
                {page.heroSupport}
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Link
                  to={contactHref(page)}
                  className="inline-flex items-center justify-center font-mono text-[11px] font-bold uppercase tracking-[0.1em] bg-lime text-ink px-7 h-[48px] border-[2px] border-ink hover:translate-x-[2px] hover:translate-y-[2px] transition-transform shadow-[4px_4px_0px_#050505] hover:shadow-none w-fit"
                >
                  Get Free Diagnosis <ArrowRight size={16} strokeWidth={3} className="ml-2" />
                </Link>
                <Link
                  to="/#work"
                  className="inline-flex items-center justify-center font-mono text-[11px] font-bold uppercase tracking-[0.1em] bg-paper text-ink px-7 h-[48px] border-[2px] border-ink hover:bg-ink/5 transition-colors w-fit"
                >
                  View Our Work <ArrowRight size={16} strokeWidth={3} className="ml-2" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual concept={page.heroConcept} />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="Who this is for" title={page.audience.h2} body={page.audience.body} />
          <CardGrid items={page.audience.cards} />
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 bg-[#F5F4EF] border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="The problem" title={page.problem.h2} body={page.problem.body} />
          {page.slug === 'shopify-ecommerce-websites' ? (
            <ShopifyProblemWall items={page.problem.bullets} />
          ) : (
            <CardGrid items={page.problem.bullets} accent="paper" />
          )}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="What DesignQure does" title={page.solution.h2} body={page.solution.body} />
          {page.slug === 'website-redesign' ? (
            <BentoFeatureGrid items={page.solution.cards} />
          ) : (
            <CardGrid items={page.solution.cards} />
          )}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 bg-[#F5F4EF] border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="Process" title={page.process.h2} />
          <ProcessSteps page={page} />
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="Portfolio preview" title={page.portfolio.h2} body={page.portfolio.body} />
          <PortfolioPreview page={page} />
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-20 bg-[#F5F4EF] border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <SectionHeader label="Related services" title={page.related.h2} />
          <RelatedServices page={page} />
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-10 py-16 md:py-24 border-b-[2px] border-ink">
        <div className="max-w-[1180px] mx-auto">
          <ServiceFAQ page={page} />
        </div>
      </section>

      <FinalCTA page={page} />
    </article>
  );
}
