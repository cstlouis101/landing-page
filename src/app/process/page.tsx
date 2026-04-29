import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Process',
  description:
    'How McWhinnie Custom Builders works — five steps from the first conversation to the final walkthrough. No hidden escalations. No surprises.',
};

const steps = [
  {
    number: '01',
    title: 'The Conversation',
    body: 'Every project begins with listening. We want to understand your vision in full — not just the scope, but the feeling you are after. What you have imagined. What you have been living with. What success looks like when we hand you the keys.',
    detail: 'There is no charge for the first conversation. There is no pitch. We are simply listening.',
  },
  {
    number: '02',
    title: 'The Proposal',
    body: 'A detailed proposal that accounts for every element of scope, material, and timeline. No hidden escalations. No vague allowances. You will know exactly what you are getting and what it costs before we break ground.',
    detail: 'Specificity protects the client. A vague proposal is a risk transferred.',
  },
  {
    number: '03',
    title: 'The Build',
    body: 'Joey manages every project personally. Your home is treated with the same care we would give our own. Communication is consistent. If something changes — material availability, unforeseen conditions — you hear about it immediately, with options.',
    detail: 'You will never hear about a problem after it is already solved without your input.',
  },
  {
    number: '04',
    title: 'The Finish',
    body: 'The final 10% of a renovation is where most projects separate themselves. It is where the millwork is fitted, the reveals are set, the trim is hung. This is where we are most rigorous — because it is what you will see every day for the next thirty years.',
    detail: 'The reveal gap on a cabinet door is 3/32 of an inch. Every cabinet. Every door. Every time.',
  },
  {
    number: '05',
    title: 'The Walkthrough',
    body: 'We do not consider a project complete until you do. The final walkthrough is thorough and unhurried. Every punch list item is addressed before we close out. And we remain available after — because a relationship with a client does not end at substantial completion.',
    detail: 'The last day of a project matters as much as the first.',
  },
];

const commitments = [
  {
    title: 'Single point of contact',
    desc: 'Joey manages every project personally. You will not be handed to a project manager who has never picked up a plane.',
  },
  {
    title: 'Transparent communication',
    desc: 'Weekly written updates. Immediate notification of any change that affects scope, cost, or timeline — with options, not apologies.',
  },
  {
    title: 'Limited annual volume',
    desc: 'We take on a handful of projects each year. Not because of capacity — because of commitment. Your project receives full attention.',
  },
  {
    title: 'The same standard throughout',
    desc: 'The precision that goes into the structural work is the same precision that goes into the finish. There is no back-of-the-cupboard standard.',
  },
];

export default function ProcessPage() {
  return (
    <>
      {/* Header */}
      <section className="relative section-py pt-40 md:pt-48 section-px overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              How We Build
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} direction="up">
            <h1
              className="text-5xl md:text-7xl font-serif font-light text-cream leading-[1.05] mb-8 max-w-3xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Premium renovation requires more than skilled hands.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.35} direction="up">
            <p className="text-cream/50 font-sans font-light text-base md:text-lg leading-relaxed max-w-2xl">
              It requires a process that protects your home, your schedule, and your investment — from the first conversation to the last walkthrough.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="gold-line mx-16" />

      {/* Steps */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto">
          <StaggerContainer className="space-y-0">
            {steps.map((step, idx) => (
              <StaggerItem key={step.number}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 py-16 ${
                  idx < steps.length - 1 ? 'border-b border-gold/10' : ''
                }`}>
                  <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start gap-4">
                    <span
                      className="text-6xl font-serif font-light text-gold/20 leading-none"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {step.number}
                    </span>
                  </div>
                  <div className="lg:col-span-5">
                    <h2
                      className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-6"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {step.title}
                    </h2>
                    <p className="text-cream/55 font-sans font-light text-base leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                  <div className="lg:col-span-5 lg:col-start-8 flex items-center">
                    <div className="border-l-2 border-gold/30 pl-6">
                      <p
                        className="text-lg font-serif font-light text-cream/40 italic leading-relaxed"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Image break */}
      <section className="section-px pb-20">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <div className="relative aspect-[21/9] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=80"
                alt="McWhinnie Custom Builders — precision renovation process MetroWest"
                fill
                className="object-cover"
                style={{ objectPosition: '50% 60%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/70" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/50 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p
                  className="text-3xl md:text-5xl font-serif font-light text-cream text-center italic max-w-2xl leading-[1.3]"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  &ldquo;The work speaks. It always has.&rdquo;
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-bg-2 border-y border-gold/10 section-py section-px">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-4">
              Our Commitments
            </p>
            <h2
              className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-16 max-w-xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              What every McWhinnie client can count on.
            </h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {commitments.map((c) => (
              <StaggerItem key={c.title}>
                <div className="border border-gold/10 p-8 hover:border-gold/30 transition-colors duration-500">
                  <h3
                    className="text-xl font-serif font-light text-cream mb-4"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {c.title}
                  </h3>
                  <p className="text-cream/50 font-sans font-light text-sm leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Designer note */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80"
                alt="Architectural millwork precision — built-in cabinetry detail"
                fill
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection direction="left" delay={0.2}>
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              For Designers &amp; Architects
            </p>
            <h2
              className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Your design vision drives the project.
            </h2>
            <p className="text-cream/55 font-sans font-light text-base leading-relaxed mb-6">
              Our job is to protect it through construction — to make sure what gets built matches what you specified, the millwork tolerances support the hardware you&rsquo;ve selected, and your client&rsquo;s experience of the process reflects well on both of us.
            </p>
            <p className="text-cream/55 font-sans font-light text-base leading-relaxed mb-10">
              We are fluent in working from architectural drawings and in protecting design intent through every stage of the build.
            </p>
            <Link href="/contact" className="btn-outline inline-flex items-center gap-3">
              Build your referral network
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bg-2 border-t border-gold/10 section-py section-px">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              Ready to Begin
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Every project starts with a conversation.
            </h2>
            <p className="text-cream/50 font-sans font-light leading-relaxed mb-10 text-base">
              Tell us what you&rsquo;re building. We&rsquo;ll tell you honestly whether it&rsquo;s a fit.
            </p>
            <Link href="/contact" className="btn-gold inline-flex items-center gap-3">
              Start the conversation
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
