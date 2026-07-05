import { portfolioProjects } from '@/data/portfolioProjects';

export type ServicePageSlug =
  | 'website-redesign'
  | 'startup-websites'
  | 'shopify-ecommerce-websites';

export interface ServicePageData {
  slug: ServicePageSlug;
  path: string;
  eyebrow: string;
  seoTitle: string;
  metaDescription: string;
  serviceType: string;
  h1: string;
  heroIntro: string;
  heroSupport: string;
  heroConcept: 'redesign' | 'startup' | 'ecommerce';
  primaryPhrases: string[];
  audience: {
    h2: string;
    body: string;
    cards: string[];
  };
  problem: {
    h2: string;
    body: string;
    bullets: string[];
  };
  solution: {
    h2: string;
    body: string;
    cards: string[];
  };
  process: {
    h2: string;
    steps: Array<{ title: string; body: string }>;
  };
  portfolio: {
    h2: string;
    body: string;
    projects: Array<{ sourceTitle: string; displayTitle: string }>;
  };
  related: {
    h2: string;
    links: Array<{ label: string; path: string }>;
  };
  faq: {
    h2: string;
    items: Array<{ question: string; answer: string }>;
  };
  finalCta: {
    h2: string;
    body: string;
  };
}

export const servicePages: Record<ServicePageSlug, ServicePageData> = {
  'website-redesign': {
    slug: 'website-redesign',
    path: '/services/website-redesign',
    eyebrow: 'Website Redesign',
    seoTitle: 'Website Redesign Services for Startups & Growing Brands | DesignQure',
    metaDescription:
      'Conversion-focused website redesign services for startups, small brands, and e-commerce businesses. We turn outdated websites into sharper, modern sites that build trust and convert.',
    serviceType: 'Website redesign services',
    h1: 'Website Redesign That Makes Your Brand Look Serious',
    heroIntro:
      'Your website should not feel like the weakest part of your business. DesignQure redesigns outdated, unclear, or underperforming websites into sharper digital experiences built around trust, clarity, and conversion.',
    heroSupport:
      'For small brands, service businesses, and startups that already have something live, but know it needs to work harder.',
    heroConcept: 'redesign',
    primaryPhrases: [
      'website redesign services',
      'website redesign agency',
      'website redesign for small businesses',
      'conversion-focused website redesign',
      'website redesign for startups',
    ],
    audience: {
      h2: 'For businesses that have outgrown their current website',
      body:
        'This service is for brands that already have a website, but it no longer reflects the quality of the business behind it. Maybe the design feels dated. Maybe the message is unclear. Maybe the site looks fine on desktop but falls apart on mobile. Or maybe people visit, browse for a few seconds, and leave without taking action.',
      cards: [
        'Small businesses with outdated websites',
        'Service brands that need more trust',
        'Startups preparing for outreach or ads',
        'Teams getting traffic but weak enquiries',
        'Brands that want to look premium without becoming generic',
      ],
    },
    problem: {
      h2: 'A weak website quietly makes people doubt you',
      body:
        'Most visitors will not tell you your website confused them. They will just leave. A poor first impression can make a good business look smaller, riskier, or less serious than it actually is.',
      bullets: [
        'The homepage does not explain the offer quickly',
        'The design feels old or template-made',
        'Mobile users have a weaker experience',
        'The site has no clear journey toward enquiry',
        'The brand looks less premium than the actual service',
        'The website does not build enough trust before asking for action',
      ],
    },
    solution: {
      h2: 'We redesign around clarity, credibility, and action',
      body:
        'DesignQure does not just make websites prettier. We restructure the page, sharpen the message, improve the visual hierarchy, and rebuild the experience so visitors understand who you are, what you do, why it matters, and what to do next.',
      cards: [
        'Homepage structure that explains the offer fast',
        'Conversion-focused section flow',
        'Stronger trust-building blocks',
        'Cleaner service and offer presentation',
        'Mobile-first layout refinement',
        'Sharper CTA placement',
        'Premium visuals without unnecessary clutter',
      ],
    },
    process: {
      h2: 'A redesign process built to remove guesswork',
      steps: [
        {
          title: 'Diagnose',
          body: 'We review the current site, offer, audience, messaging, layout, mobile experience, and conversion path.',
        },
        {
          title: 'Restructure',
          body: 'We map the sections your website actually needs, remove friction, and create a stronger page flow.',
        },
        {
          title: 'Redesign',
          body: 'We rebuild the visual system so the site feels sharper, more credible, and more aligned with the brand.',
        },
        {
          title: 'Refine',
          body: 'We test the experience across desktop and mobile, polish the interactions, and make sure the site feels ready to show.',
        },
      ],
    },
    portfolio: {
      h2: 'Redesign work with a sharper first impression',
      body:
        'A quick look at projects where the goal was not just a better-looking website, but a stronger digital presence.',
      projects: [
        { sourceTitle: 'Banking Equipment Solutions', displayTitle: 'MIF Solutions' },
        { sourceTitle: 'R Digital', displayTitle: 'RDigital' },
      ],
    },
    related: {
      h2: 'Related ways we can help',
      links: [
        { label: 'Startup Websites', path: '/services/startup-websites' },
        { label: 'Shopify & E-Commerce Websites', path: '/services/shopify-ecommerce-websites' },
      ],
    },
    faq: {
      h2: 'Website redesign FAQs',
      items: [
        {
          question: 'Do you redesign existing websites?',
          answer:
            'Yes. We can redesign an existing website while keeping the parts that still work, then improve the structure, visual hierarchy, messaging, and mobile experience.',
        },
        {
          question: 'Is the redesign focused only on visuals?',
          answer:
            'No. The goal is not just to make the site look better. The redesign is built around clarity, trust, and conversion so visitors can understand the offer and take action faster.',
        },
        {
          question: 'Can you redesign websites for clients outside Pakistan?',
          answer:
            'Yes. DesignQure works with English-speaking brands and is especially focused on clients in the US, UK, and Canada.',
        },
        {
          question: 'Will the redesigned website be mobile optimized?',
          answer:
            'Yes. Mobile experience is a core part of the redesign because many users will judge the brand from a phone before ever seeing the desktop version.',
        },
        {
          question: 'Do I need to have all copy and images ready?',
          answer:
            'Not necessarily. Existing content can be improved, reorganized, or rewritten where needed. If brand assets are limited, the page can still be structured properly first.',
        },
      ],
    },
    finalCta: {
      h2: 'Your website might be costing you trust',
      body: 'Send us your current site and we will take a look at what is holding it back.',
    },
  },
  'startup-websites': {
    slug: 'startup-websites',
    path: '/services/startup-websites',
    eyebrow: 'Startup Websites',
    seoTitle: 'Website Design for Startups That Need to Launch Fast | DesignQure',
    metaDescription:
      'Startup website design for founders who need a credible, premium, conversion-focused website — built around clarity and trust, ready for launch, outreach, and paid traffic.',
    serviceType: 'Startup website design',
    h1: 'Startup Websites Built to Make Founders Look Ready',
    heroIntro:
      'When someone hears about your startup, your website is usually where they check if you are real. DesignQure builds startup websites that explain the idea clearly, make the brand feel credible, and give visitors a reason to take the next step.',
    heroSupport:
      'For founders preparing for launches, outreach, investor conversations, partnerships, paid ads, or early customer acquisition.',
    heroConcept: 'startup',
    primaryPhrases: [
      'startup website design',
      'startup web design agency',
      'website design for startups',
      'website design for founders',
      'startup landing page design',
    ],
    audience: {
      h2: 'For founders who need more than a placeholder site',
      body:
        'This is for startups that need to look credible before they are widely known. You may not need a giant website yet, but you do need a sharp one. Something that explains the product, builds trust quickly, and makes the business feel serious from the first scroll.',
      cards: [
        'Early-stage founders preparing to launch',
        'Startups running outreach or paid ads',
        'New businesses that need credibility fast',
        'Service-based startups explaining a new offer',
        'Founders replacing a basic landing page',
        'Teams that need a site before sales conversations',
      ],
    },
    problem: {
      h2: 'Most startup websites either say too little or try to say everything',
      body:
        'A startup website has one job before anything else: make people understand what you do and why they should care. If the page feels vague, messy, or too generic, visitors do not stick around long enough to be convinced.',
      bullets: [
        'The offer is hard to understand',
        'The page feels like a generic template',
        'There is no clear story or positioning',
        'The design does not build confidence',
        'The CTA appears before trust is created',
        'The site feels too early, even if the idea is strong',
      ],
    },
    solution: {
      h2: 'We turn early-stage ideas into credible digital presence',
      body:
        'DesignQure builds startup websites around clarity, positioning, and momentum. The page should make the startup easier to understand, easier to trust, and easier to act on.',
      cards: [
        'Clear hero messaging',
        'Strong offer explanation',
        'Trust-building section flow',
        'Founder-friendly positioning',
        'Landing page or full website structure',
        'Mobile-first visual design',
        'CTA path for leads, calls, signups, or enquiries',
      ],
    },
    process: {
      h2: 'From rough idea to serious website',
      steps: [
        {
          title: 'Clarify',
          body: 'We understand the startup, audience, offer, and what the site needs to achieve.',
        },
        {
          title: 'Position',
          body: 'We shape the core message so visitors quickly understand what the business does and why it matters.',
        },
        {
          title: 'Design',
          body: 'We create a premium page structure with visual hierarchy, sections, and interactions that support the story.',
        },
        {
          title: 'Launch-ready polish',
          body: 'We refine mobile, responsiveness, CTA flow, and the final details that make the site feel credible.',
        },
      ],
    },
    portfolio: {
      h2: 'Startup-style websites with sharper positioning',
      body:
        'A look at projects built around clarity, trust, and stronger first impressions for newer or growing brands.',
      projects: [
        { sourceTitle: 'Ampify4U', displayTitle: 'Ampify4U' },
        { sourceTitle: 'House of Projectors', displayTitle: 'House of Projectors' },
      ],
    },
    related: {
      h2: 'Related services for growing brands',
      links: [
        { label: 'Website Redesign', path: '/services/website-redesign' },
        { label: 'Shopify & E-Commerce Websites', path: '/services/shopify-ecommerce-websites' },
      ],
    },
    faq: {
      h2: 'Startup website FAQs',
      items: [
        {
          question: 'Do startups need a full website or just a landing page?',
          answer:
            'It depends on the offer. Some startups only need a focused landing page, while others need a fuller website with service, product, about, and contact sections. The structure should match the stage of the business.',
        },
        {
          question: 'Can you help if my startup is still early?',
          answer:
            'Yes. Early-stage startups often benefit from a sharper website because it helps explain the idea, build confidence, and support outreach before the brand is widely known.',
        },
        {
          question: 'Do you write the website copy too?',
          answer:
            'We can help shape and refine the copy so the message is clearer, more direct, and easier for visitors to understand.',
        },
        {
          question: 'Can the site be built for lead generation?',
          answer:
            'Yes. The website can be structured around enquiries, calls, waitlist signups, demo requests, or any other primary action that fits the startup.',
        },
        {
          question: 'Do you work with founders in the US, UK, and Canada?',
          answer:
            'Yes. DesignQure is focused on English-speaking markets, especially the US, UK, and Canada.',
        },
      ],
    },
    finalCta: {
      h2: 'Give your startup a site that feels ready',
      body:
        'Send us your idea, current website, or rough landing page. We will help you see what needs to change.',
    },
  },
  'shopify-ecommerce-websites': {
    slug: 'shopify-ecommerce-websites',
    path: '/services/shopify-ecommerce-websites',
    eyebrow: 'Shopify & E-Commerce',
    seoTitle: 'Shopify Website Design for E-Commerce Brands | DesignQure',
    metaDescription:
      'Shopify website design and e-commerce store redesign for product brands that need a sharper storefront, stronger trust, and a better path to conversion.',
    serviceType: 'Shopify and ecommerce website design',
    h1: 'Shopify & E-Commerce Websites Built for Trust and Conversion',
    heroIntro:
      'A product brand needs more than a store that technically works. It needs a shopping experience that makes the product feel desirable, answers doubts quickly, and gives buyers enough confidence to move toward checkout.',
    heroSupport:
      'For Shopify brands, ecommerce teams, and product businesses that want a sharper storefront and a stronger path to purchase.',
    heroConcept: 'ecommerce',
    primaryPhrases: [
      'Shopify website design',
      'ecommerce website design',
      'Shopify website redesign',
      'Shopify web design agency',
      'ecommerce conversion design',
    ],
    audience: {
      h2: 'For product brands that need their store to sell the brand better',
      body:
        'This service is for ecommerce brands that know the product is stronger than the website makes it look. Whether you are launching, redesigning, or trying to improve trust, the store needs to make buying feel easier and safer.',
      cards: [
        'Shopify brands with weak storefronts',
        'Product brands preparing to launch',
        'Ecommerce stores with poor mobile experience',
        'Brands with traffic but weak conversion',
        'Stores that need stronger product storytelling',
        'Small product businesses trying to look premium',
      ],
    },
    problem: {
      h2: 'Shoppers leave when the store does not build enough confidence',
      body:
        'Online buyers are skeptical. They compare quickly, scan fast, and leave the moment something feels unclear. A weak ecommerce website can make a good product feel risky.',
      bullets: [
        'Product value is not explained clearly',
        'Homepage does not guide shoppers',
        'Product pages feel thin or generic',
        'Trust sections are missing',
        'Mobile shopping feels clunky',
        'Navigation makes discovery harder',
        'Brand presentation does not feel premium enough',
      ],
    },
    solution: {
      h2: 'We design ecommerce experiences that make buying feel easier',
      body:
        'DesignQure creates Shopify and ecommerce websites with stronger storytelling, cleaner navigation, sharper product presentation, and trust-building sections that help shoppers understand the product and move toward purchase.',
      cards: [
        'Conversion-focused homepage structure',
        'Product storytelling sections',
        'Stronger product page layouts',
        'Trust and credibility blocks',
        'Mobile-first shopping experience',
        'Clear navigation and category flow',
        'Premium brand presentation',
        'CTA and purchase journey refinement',
      ],
    },
    process: {
      h2: 'A sharper store from first impression to checkout path',
      steps: [
        {
          title: 'Audit',
          body: 'We review the current store, product presentation, homepage flow, mobile experience, and trust signals.',
        },
        {
          title: 'Structure',
          body: 'We map the store experience around buyer questions, product value, and the path to purchase.',
        },
        {
          title: 'Design',
          body: 'We create a sharper ecommerce interface that feels premium, clear, and easier to shop.',
        },
        {
          title: 'Polish',
          body: 'We refine mobile layouts, product sections, CTA visibility, and final interaction details.',
        },
      ],
    },
    portfolio: {
      h2: 'E-commerce work built around product appeal',
      body:
        'A look at product-focused projects where the goal was to make the store feel more trustworthy, premium, and easier to browse.',
      projects: [
        { sourceTitle: 'Collectors Hub', displayTitle: 'Collectors Hub' },
        { sourceTitle: 'Noka Organics', displayTitle: 'Noka Organics' },
      ],
    },
    related: {
      h2: 'Related services for product brands',
      links: [
        { label: 'Website Redesign', path: '/services/website-redesign' },
        { label: 'Startup Websites', path: '/services/startup-websites' },
      ],
    },
    faq: {
      h2: 'Shopify store FAQs',
      items: [
        {
          question: 'Do you only design Shopify websites?',
          answer:
            'Shopify is a major focus, but the same ecommerce design thinking can apply to other storefronts too. The goal is to improve product presentation, trust, mobile experience, and conversion flow.',
        },
        {
          question: 'Can you redesign an existing Shopify store?',
          answer:
            'Yes. We can redesign an existing store by improving the homepage, product pages, navigation, trust sections, and mobile shopping experience.',
        },
        {
          question: 'Can you help with product storytelling?',
          answer:
            'Yes. Product storytelling is a key part of ecommerce design. The store should explain what the product is, why it matters, who it is for, and why someone should trust the brand.',
        },
        {
          question: 'Will the store be mobile optimized?',
          answer:
            'Yes. Ecommerce buyers often browse and compare from mobile, so the mobile experience must be clean, fast, and easy to shop.',
        },
        {
          question: 'Can you design for conversion without making the store look aggressive?',
          answer:
            'Yes. Conversion-focused design does not mean loud popups and pressure tactics. It means clearer structure, better trust, stronger product presentation, and a smoother path to purchase.',
        },
      ],
    },
    finalCta: {
      h2: 'Make your store feel easier to trust',
      body:
        'Send us your current store or product idea. We will help you see what needs to improve before more shoppers land on it.',
    },
  },
};

export const serviceLinks = [
  { label: 'Website Redesign', path: '/services/website-redesign' },
  { label: 'Startup Websites', path: '/services/startup-websites' },
  { label: 'Shopify & E-Commerce Websites', path: '/services/shopify-ecommerce-websites' },
];

export function getServicePortfolioProjects(page: ServicePageData) {
  return page.portfolio.projects.map((entry) => {
    const project = portfolioProjects.find((item) => item.title === entry.sourceTitle);
    return {
      ...entry,
      project,
    };
  });
}
