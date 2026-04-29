import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'McWhinnie Custom Builders — MetroWest Premier Renovation',
  description:
    'Built for people who refuse to accept ordinary. MetroWest\'s premier renovation builder. Thirty years of craft. A handful of projects each year. Every detail yours.',
};

const credentials = [
  '30 Years of Craft',
  'Unrestricted CSL',
  'Union-Trained Crew',
  'MetroWest & Greater Boston',
  'Select Projects Only',
];

const workTeaser = [
  {
    title: 'Custom Kitchens',
    desc: 'The room most clients have been imagining the longest — built to outlast the decade.',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80',
    alt: 'Custom kitchen renovation with bespoke cabinetry',
  },
  {
    title: 'Architectural Millwork',
    desc: 'Built-ins, panelling, and bespoke elements fitted to tolerances that never shift.',
    img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80',
    alt: 'Architectural millwork and built-in cabinetry',
  },
  {
    title: 'Whole-Home Renovations',
    desc: 'Full attention. Single point of accountability. Every room managed personally.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80',
    alt: 'Luxury whole-home renovation interior',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=85"
            alt="Premium custom kitchen renovation by McWhinnie Custom Builders"
            fill
            priority
            className="object-cover scale-105"
            style={{ objectPosition: '50% 40%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/50 to-transparent" />
        </div>

        <div className="relative z-10 section-px pb-20 md:pb-28 max-w-4xl">
          <AnimatedSection delay={0.2} direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              MetroWest &amp; Greater Boston
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.4} direction="up">
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-cream leading-[1.05] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Built for people who<br />
              <em>refuse to accept</em><br />
              ordinary.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.6} direction="up">
            <p className="text-cream/60 text-base md:text-lg font-sans font-light leading-relaxed max-w-lg mb-10">
              MetroWest&rsquo;s premier renovation builder. Thirty years of craft. A handful of projects each year. Every detail yours.
            </p>
            <Link href="/work" className="btn-outline inline-flex items-center gap-3">
              See the work
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Credentials bar */}
      <section className="bg-bg-2 border-y border-gold/10 py-5 overflow-hidden">
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...credentials, ...credentials].map((c, i) => (
              <span key={i} className="flex items-center gap-8 text-[10px] tracking-widest uppercase font-sans text-cream/40">
                <span className="text-gold">·</span>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Belief statement */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection direction="right">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              The Standard
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.15]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              A home should outlast the decade it was built in.
            </h2>
          </AnimatedSection>
          <AnimatedSection direction="left" delay={0.2}>
            <p className="text-cream/55 font-sans font-light leading-relaxed text-base mb-6">
              We take on a limited number of renovation projects each year — kitchens, additions, whole-home renovations — because exceptional work cannot be rushed or replicated at scale.
            </p>
            <p className="text-cream/55 font-sans font-light leading-relaxed text-base mb-10">
              Every project is managed personally by Joey McWhinnie. Every decision is made with the next thirty years in mind.
            </p>
            <Link href="/story" className="hover-underline text-[11px] tracking-widest uppercase font-sans text-gold flex items-center gap-2">
              Our story
              <ArrowRight size={12} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-line mx-16 md:mx-24" />

      {/* Work teaser */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-4">
                  Selected Work
                </p>
                <h2
                  className="text-4xl md:text-5xl font-serif font-light text-cream"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  The work.
                </h2>
              </div>
              <Link href="/work" className="hover-underline text-[11px] tracking-widest uppercase font-sans text-cream/50 hover:text-gold transition-colors flex items-center gap-2">
                View all projects
                <ArrowRight size={12} />
              </Link>
            </div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workTeaser.map((item) => (
              <StaggerItem key={item.title}>
                <Link href="/work" className="product-card group block">
                  <div className="relative aspect-[4/5] overflow-hidden mb-5">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      className="object-cover product-card-img"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-2">
                    {item.title}
                  </p>
                  <p className="text-cream/50 font-sans font-light text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <AnimatedSection delay={0.3} className="mt-10 text-center">
            <Link href="/work" className="btn-outline inline-flex items-center gap-3">
              View all projects
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Referral pull quote */}
      <section className="bg-bg-3 border-y border-gold/10 section-py section-px">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection direction="none">
            <p className="text-gold text-4xl font-serif font-light mb-8" style={{ fontFamily: 'var(--font-cormorant)' }}>&ldquo;</p>
            <blockquote
              className="text-2xl md:text-3xl lg:text-4xl font-serif font-light text-cream leading-[1.3] italic"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Interior designers and architects choose their builders carefully. Their reputation depends on it. We build the kind of work they are proud to put their name beside.
            </blockquote>
            <div className="gold-line mt-12 mx-auto max-w-24" />
          </AnimatedSection>
        </div>
      </section>

      {/* Process teaser */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right" className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=80"
                alt="Craftsman at work — McWhinnie Custom Builders"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/30 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-bg-2 border border-gold/20 p-8 max-w-[220px]">
              <p className="text-4xl font-serif font-light text-cream mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>30</p>
              <p className="text-[9px] tracking-widest2 uppercase text-gold font-sans">Years of Craft</p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2}>
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              How We Build
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.15] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Premium renovation requires more than skilled hands.
            </h2>
            <p className="text-cream/55 font-sans font-light leading-relaxed text-base mb-10">
              It requires a process that protects your home, your schedule, and your investment — from the first conversation to the last walkthrough. Five steps. No surprises.
            </p>
            <Link href="/process" className="btn-outline inline-flex items-center gap-3">
              Our process
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-py section-px bg-bg-2 border-t border-gold/10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              Select Projects Only
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Ready to build the space you&rsquo;ve been imagining?
            </h2>
            <p className="text-cream/50 font-sans font-light leading-relaxed mb-10 text-base">
              We take on a limited number of projects each year. If you are planning a significant renovation in MetroWest or Greater Boston, we would like to hear about it.
            </p>
            <Link href="/contact" className="btn-gold inline-flex items-center gap-3">
              Let&rsquo;s talk about what you&rsquo;re building
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
