import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/ui/Motion';
import { forceScrollTop } from '@/lib/scroll';
import { MessageSquare } from 'lucide-react';

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const faqLinkClass = 'underline underline-offset-2 hover:text-blue transition-colors';

function FaqLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} onClick={forceScrollTop} className={faqLinkClass}>
      {children}
    </Link>
  );
}

interface ContactFaqSectionProps {
  preselectedService?: string;
  leadSource?: string;
}

// ---------------------------------------------------------------------------
// FAQ data — all Q&A text is static in the DOM for full SEO crawlability.
// ---------------------------------------------------------------------------
const FAQ_DATA: Array<{ question: string; answer: React.ReactNode }> = [
  {
    question: "How soon can you start?",
    answer: "We don't usually need weeks to get started. Once the scope, content, and direction are clear, we can often begin quickly. Focused website projects are usually wrapped within 7–10 working days, while the full process, including research and refinement, can typically fit within 10–15 working days, depending on complexity.",
  },
  {
    question: "Do you work with startups?",
    answer: "Yes, absolutely. We work with startups, small brands, and growing businesses that need a sharp online presence without dragging the process for months. If the idea is clear, we can move fast.",
  },
  {
    question: "What happens after I submit this?",
    answer: "We'll review your inquiry and get back with the next step. If it feels like a good fit, we'll map out the scope, timeline, required content, and the best way to move your project forward.",
  },
  {
    question: "Do you only design websites?",
    answer: "No. Alongside websites, we also work on graphic design, brand identity, Amazon listing visuals, A+ Content, storefront creatives, and other e-commerce platform designs. Some projects are full brand-to-website builds, while others are focused design deliverables.",
  },
  {
    question: "What should I look for when hiring a web design agency?",
    answer: "Look for an agency that asks about your goals before talking about aesthetics. A good web design agency should understand conversion, not just visuals — it should show you work that performed, not just looked nice. Check whether their portfolio covers your type of business: startup, e-commerce, Shopify, or service-based. Process matters more than portfolio size.",
  },
  {
    question: "Should I use a website template or hire a designer?",
    answer: (
      <>
        Templates are fine for early-stage validation. But once you're driving real traffic or trying to close real
        clients, custom <FaqLink to="/services/startup-websites">website design for startups</FaqLink> will almost
        always outperform a template — in credibility, conversion rate, and brand perception. The gap shows most on
        first impressions.
      </>
    ),
  },
  {
    question: "How do I make my startup website look more credible?",
    answer: "Website credibility comes from clarity, not complexity. Clear messaging above the fold, strong visual hierarchy, real social proof, and a design that feels intentional — not assembled from parts. A sharp first impression, a clear offer, and one focused CTA will do more than a six-section feature grid.",
  },
  {
    question: "What makes a Shopify store design high-converting?",
    answer: (
      <>
        A high-converting Shopify store design removes friction at every step: fast load, clear product photography, a
        layout that answers objections before the customer raises them, and a checkout flow that doesn't make people
        think. Custom <FaqLink to="/services/shopify-ecommerce-websites">Shopify website design</FaqLink> gives your
        brand a distinct visual identity built for your specific customer.
      </>
    ),
  },
  {
    question: "When should I redesign my website?",
    answer: (
      <>
        Redesign when your site stops serving your business goals — not just when it looks dated. Key signals: high
        bounce rate, leads not converting, visual positioning no longer matching your pricing, or competitors looking
        sharper. Our <FaqLink to="/services/website-redesign">website redesign services</FaqLink> are most effective
        when driven by a clear objective: better credibility, stronger conversion, or repositioned brand.
      </>
    ),
  },
];

// Card accent colours cycle through the site palette
const CARD_ACCENTS = [
  'bg-lime text-ink',
  'bg-orange text-ink',
  'bg-ink text-lime',
  'bg-lime text-ink',
  'bg-blue text-white',
  'bg-orange text-ink',
  'bg-ink text-paper',
  'bg-lime text-ink',
  'bg-orange text-ink',
];

// ---------------------------------------------------------------------------
// FAQ Card — question and answer are always in the DOM (no JS-gated hiding)
// ---------------------------------------------------------------------------
const FAQCard = ({
  item,
  index,
}: {
  item: (typeof FAQ_DATA)[0];
  index: number;
}) => {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  return (
    <article
      className={`
        flex-none
        w-[268px] sm:w-[296px] md:w-[324px] lg:w-[352px]
        border-[2px] border-r-0 last:border-r-[2px] border-ink
        bg-[#F5F4EF] flex flex-col
        snap-start
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-1
      `}
    >
      {/* Number header */}
      <div className={`flex items-center px-5 py-[9px] border-b-[2px] border-ink ${accent}`}>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Question — always visible in DOM */}
      <div className="px-5 pt-4 pb-3 border-b border-ink/15">
        <h3 className="font-display font-bold text-[14px] md:text-[15px] lg:text-[16px] uppercase tracking-tight text-ink leading-[1.15]">
          {item.question}
        </h3>
      </div>

      {/* Answer — always visible in DOM, no JS-gating */}
      <div className="px-5 pt-4 pb-6 flex-1">
        <p className="font-sans text-[12px] md:text-[12.5px] font-medium leading-[1.6] text-ink/65">
          {item.answer}
        </p>
      </div>
    </article>
  );
};

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export function ContactFaqSection({ preselectedService = '', leadSource = '' }: ContactFaqSectionProps) {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [serviceValue, setServiceValue] = useState('');
  const [leadSourceValue, setLeadSourceValue] = useState('');

  // FAQ scroll rail
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedService) setServiceValue(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    setLeadSourceValue(leadSource);
  }, [leadSource]);

  const encode = (data: Record<string, string>) =>
    new URLSearchParams(data).toString();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, string> = { "form-name": "contact" };
    formData.forEach((value, key) => { data[key] = String(value); });
    try {
      setSubmitStatus("submitting");
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      form.reset();
      setServiceValue('');
      setLeadSourceValue('');
      setSubmitStatus("success");
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitStatus("error");
    }
  };

  // Scroll rail navigation — respects prefers-reduced-motion
  const scrollBy = useCallback((direction: 1 | -1) => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.querySelector('article');
    const amount = card ? card.offsetWidth : 324;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollRef.current.scrollBy({
      left: direction * amount,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, []);

  const scrollPrev = useCallback(() => scrollBy(-1), [scrollBy]);
  const scrollNext = useCallback(() => scrollBy(1), [scrollBy]);

  return (
    <section id="contact" className="bg-[#F5F4EF] w-full border-b-[2px] border-ink">
      {/* ORANGE MARQUEE */}
      <div className="w-full max-w-[100vw] h-[48px] md:h-[64px] bg-orange border-b-[2px] border-ink overflow-hidden flex items-center shrink-0">
        <style>{`
          @keyframes marquee-fast {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes contact-message-in {
            0% { opacity: 0; transform: translateY(8px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-marquee-fast {
            animation: marquee-fast 40s linear infinite;
          }
          .animate-contact-message-in {
            animation: contact-message-in 180ms ease-out both;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-marquee-fast {
              animation-duration: 100s;
            }
            .animate-contact-message-in {
              animation: none;
            }
          }
          /* Hide scrollbar on FAQ rail across browsers */
          .faq-rail::-webkit-scrollbar { display: none; }
          .faq-rail { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
        <div className="flex whitespace-nowrap animate-marquee-fast font-mono text-[13px] md:text-[18px] font-bold uppercase tracking-[0.05em] text-ink items-center mt-[1px] w-max">
          {[...Array(8)].map((_, i) => (
            <React.Fragment key={i}>
              LET'S BUILD SOMETHING GREAT <span className="mx-4 md:mx-6 opacity-50 relative -top-[1px]">·</span>
              NO FLUFF, JUST DESIGN <span className="mx-4 md:mx-6 opacity-50 relative -top-[1px]">·</span>
              CONTACT US <span className="mx-4 md:mx-6 opacity-50 relative -top-[1px]">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-10 py-20 md:py-28 lg:py-32">

        {/* ---------------------------------------------------------------- */}
        {/* CONTACT ROW — unchanged                                           */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-24 md:mb-32 lg:mb-40">

          {/* LEFT COLUMN - HEADING & CARD */}
          <div className="w-full lg:w-[45%] flex flex-col">
            <Reveal direction="up">
              <h2 className="font-display font-[900] text-[clamp(44px,11vw,92px)] md:text-[clamp(82px,9vw,110px)] lg:text-[100px] leading-[0.88] tracking-tighter text-ink uppercase mb-8 lg:mb-12 break-words">
                TELL US<br/>
                WHAT<br/>
                YOU'RE<br/>
                <span className="whitespace-nowrap" style={{ letterSpacing: '-0.04em' }}>BUILDING.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.2} className="relative mt-4">
              <div className="bg-lime p-6 md:p-8 border-2 border-ink shadow-[6px_6px_0px_#050505] -rotate-[2deg] hover:rotate-0 transition-transform origin-bottom-left max-w-sm relative z-10">
                <div className="w-10 h-10 border-2 border-ink rounded-full flex items-center justify-center bg-paper mb-4 shadow-[2px_2px_0px_#050505]">
                  <MessageSquare size={18} className="text-ink fill-ink/10" strokeWidth={2.5} />
                </div>
                <h4 className="font-display text-[22px] md:text-2xl font-bold uppercase tracking-tight text-ink mb-2 leading-tight">
                  Good website design starts with honest details.
                </h4>
                <p className="font-sans text-[14px] md:text-[15px] font-medium leading-[1.45] text-ink/90">
                  Don't hold back. The more we know, the faster we can move.
                </p>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN - FORM */}
          <div className="w-full lg:w-[55%] relative">
            <Reveal direction="up" delay={0.3} className="h-full">
              <div className="relative bg-white border-2 border-ink p-8 md:p-12 shadow-[8px_8px_0px_#050505] h-full flex flex-col pt-16 mt-8 lg:mt-0">
                {/* Floating Blue Tag */}
                <div className="absolute top-0 right-8 -translate-y-1/2 rotate-[4deg]">
                  <div className="bg-blue text-white font-mono text-[11px] md:text-[12px] font-bold uppercase tracking-wider px-4 py-2 border-2 border-ink shadow-[4px_4px_0px_#050505]">
                    PROJECT INQUIRY
                  </div>
                </div>

                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5 w-full flex-grow"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <input type="hidden" name="leadSource" value={leadSourceValue} />
                  <p hidden>
                    <label>Don't fill this out: <input name="bot-field" /></label>
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col">
                      <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Name</label>
                      <input name="name" type="text" placeholder="John Doe" className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 rounded-none" />
                    </div>
                    <div className="flex flex-col">
                      <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Email</label>
                      <input name="email" type="email" placeholder="john@example.com" className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 rounded-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                    <div className="flex flex-col">
                      <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Brand / Company</label>
                      <input name="brand" type="text" placeholder="Acme Corp" className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 rounded-none" />
                    </div>
                    <div className="flex flex-col">
                      <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Current Website</label>
                      <input name="website" type="url" placeholder="https://" className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 rounded-none" />
                    </div>
                  </div>

                  <div className="flex flex-col mt-2">
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Primary Service</label>
                    <select
                      name="service"
                      value={serviceValue}
                      onChange={(e) => setServiceValue(e.target.value)}
                      className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors cursor-pointer rounded-none"
                    >
                      <option value="" disabled>Select a service...</option>
                      <option value="website-audit">Website Audit</option>
                      <option value="website-design">Website Design</option>
                      <option value="website-redesign">Website Redesign</option>
                      <option value="template-setup">Template Setup</option>
                      <option value="brand-design">Brand / Graphic Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col mt-2">
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Estimated Budget</label>
                    <input name="budget" type="text" placeholder="e.g. $5,000" className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 rounded-none" />
                  </div>

                  <div className="flex flex-col mt-2 mb-4">
                    <label className="font-mono text-[11px] font-bold uppercase tracking-wider mb-2 text-ink/80">Message</label>
                    <textarea name="message" rows={3} placeholder="Tell us about your goals, timeline, and what's broken right now..." className="w-full border border-ink/30 focus:border-ink p-3 outline-none font-sans text-sm md:text-base font-medium text-ink bg-transparent transition-colors placeholder:text-ink/30 resize-none rounded-none"></textarea>
                  </div>

                  <button type="submit" disabled={submitStatus === "submitting"} className="w-full bg-ink text-lime border-2 border-ink h-[56px] md:h-[64px] flex items-center justify-center font-mono text-[14px] md:text-base font-bold uppercase tracking-wider hover:bg-[#111] transition-colors mt-auto group disabled:cursor-wait disabled:opacity-80">
                    {submitStatus === "submitting" ? "SENDING..." : "SUBMIT ENQUIRY"} <span className="ml-3 text-lg font-normal group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                  {submitStatus === "success" && (
                    <p role="status" aria-live="polite" className="animate-contact-message-in bg-lime border-2 border-ink shadow-[4px_4px_0px_#050505] px-4 py-3 font-sans text-sm md:text-base font-bold text-ink mt-2">
                      Thanks — your enquiry has been submitted.
                    </p>
                  )}
                  {submitStatus === "error" && (
                    <p role="alert" className="animate-contact-message-in bg-orange border-2 border-ink shadow-[4px_4px_0px_#050505] px-4 py-3 font-sans text-sm md:text-base font-bold text-ink mt-2">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* FAQ RAIL                                                          */}
        {/* Horizontal scroll strip — all Q&A in DOM, no JS-gated hiding.    */}
        {/* ---------------------------------------------------------------- */}
        <div className="border-t-2 border-ink pt-12 md:pt-16 lg:pt-20">

          {/* Header row: FAQ label + scroll controls */}
          <div className="flex items-end justify-between mb-5 md:mb-6 px-0">
            <Reveal direction="up">
              <div className="flex flex-col items-start gap-3">
                <h2 className="font-display font-[900] text-7xl md:text-8xl tracking-tighter uppercase leading-none text-ink">
                  FAQ
                </h2>
                <div className="bg-orange border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_#050505] -rotate-[3deg] w-fit">
                  READ BEFORE SENDING
                </div>
              </div>
            </Reveal>

            {/* Prev / Next — keyboard accessible, labeled for screen readers */}
            <div className="flex items-center gap-[6px] shrink-0 self-end pb-1">
              <button
                onClick={scrollPrev}
                aria-label="Previous FAQ"
                className="w-[42px] h-[42px] md:w-[48px] md:h-[48px] border-[2px] border-ink bg-paper flex items-center justify-center font-mono font-bold text-[16px] md:text-[18px] hover:bg-lime transition-colors shadow-[3px_3px_0px_#050505] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                ←
              </button>
              <button
                onClick={scrollNext}
                aria-label="Next FAQ"
                className="w-[42px] h-[42px] md:w-[48px] md:h-[48px] border-[2px] border-ink bg-paper flex items-center justify-center font-mono font-bold text-[16px] md:text-[18px] hover:bg-lime transition-colors shadow-[3px_3px_0px_#050505] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                →
              </button>
            </div>
          </div>

          {/* Scroll hint */}
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink/30 mb-0 pl-0">
            SCROLL OR DRAG →
          </p>

          {/* Card rail — negative margin breaks out of container padding for edge-to-edge feel */}
          <div className="border-t-[2px] border-b-[2px] border-ink mt-3 -mx-4 md:-mx-8 lg:-mx-10">
            <div
              ref={scrollRef}
              role="region"
              aria-label="Frequently asked questions"
              tabIndex={0}
              className="faq-rail flex overflow-x-auto snap-x snap-mandatory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue"
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              {/* Left padding card to align with container */}
              <div className="flex-none w-4 md:w-8 lg:w-10 shrink-0" aria-hidden="true" />

              {FAQ_DATA.map((item, i) => (
                <FAQCard key={i} item={item} index={i} />
              ))}

              {/* Right padding spacer */}
              <div className="flex-none w-4 md:w-8 lg:w-10 shrink-0" aria-hidden="true" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
