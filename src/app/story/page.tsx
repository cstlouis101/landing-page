import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import AnimatedSection from '@/components/AnimatedSection';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Story',
  description:
    'Thirty years. One standard. Joey McWhinnie\'s journey from Carpenters Union Local 40 through Nantucket\'s most demanding renovation work to MetroWest\'s premier custom builder.',
};

const philosophy = [
  'A home is the most significant investment most people will ever make. The renovation should add to it — in value, in function, in beauty — for decades.',
  'Every detail matters. The ones you see and the ones you don\'t. We hold both to the same standard.',
  'A good builder disappears into the work. You should walk into the finished room and feel the space — not the construction.',
  'The best projects begin with trust. We earn it through process, transparency, and a track record that speaks for itself.',
];

export default function StoryPage() {
  return (
    <>
      {/* Header */}
      <section className="relative section-py pt-40 md:pt-48 section-px overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(201,168,112,0.3) 80px)',
          }} />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              The Story
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} direction="up">
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-cream leading-[1.05]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Thirty years.<br />
              <em>One standard.</em>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Opening quote */}
      <section className="section-px pb-20">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" delay={0.1}>
            <div className="border-l-2 border-gold pl-8 md:pl-12 max-w-2xl">
              <p
                className="text-2xl md:text-3xl font-serif font-light text-cream leading-[1.4] italic"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                &ldquo;I didn&rsquo;t choose this trade. It chose me. And it has been teaching me ever since.&rdquo;
              </p>
              <p className="text-[10px] tracking-widest uppercase text-gold font-sans mt-4">
                Joey McWhinnie
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="gold-line mx-16" />

      {/* Chapter 1 */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <AnimatedSection direction="right">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-8">
              Chapter One
            </p>
            <h2
              className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Where it begins.
            </h2>
            <div className="space-y-6 text-cream/55 font-sans font-light text-base leading-relaxed">
              <p>
                Joey McWhinnie did not decide to become a builder. He became one the way most craftsmen do — through a pair of hands that found their purpose early, and a standard for finish work that refused to be lowered.
              </p>
              <p>
                Growing up in MetroWest, Joey came of age in the trade during a period when the distinction between a carpenter and a craftsman still mattered. He earned his hours through the Carpenters Union Local 40, where precision was not a differentiator — it was the baseline. Where the gap between acceptable and exceptional was the gap between a journeyman and a master.
              </p>
              <p>
                That formation marked everything that followed.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2} className="lg:pt-24">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=900&q=80"
                alt="Craftsman at work — precision carpentry"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Chapter 2 — Nantucket */}
      <section className="bg-bg-2 border-y border-gold/10 section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection direction="right" className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&q=80"
                alt="Luxury coastal architecture — Nantucket standard craftsmanship"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-bg to-transparent h-48" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2} className="order-1 lg:order-2">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-8">
              Chapter Two
            </p>
            <h2
              className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              The Nantucket years.
            </h2>
            <div className="space-y-6 text-cream/55 font-sans font-light text-base leading-relaxed">
              <p>
                For a significant stretch of his career, Joey worked on Nantucket — a place that has a way of calibrating a builder&rsquo;s standards permanently upward.
              </p>
              <p>
                Nantucket clients are not indifferent to detail. They fly in stone from Portugal and timber from the Pacific Northwest. They hire architects who have spent decades thinking about light. They expect the carpentry to match. The reveal gaps to be exact. The millwork to hold — not for a decade, but for generations.
              </p>
              <p>
                Joey built custom kitchens and architectural millwork at that level. He learned that the most demanding clients are not difficult — they simply refuse to accept ordinary. And he found that he shared that refusal.
              </p>
              <p>
                Those years did not make Joey a perfectionist. He already was one. They gave that perfectionism a context — a built record of what is possible when the standard is set correctly and the craftsman is capable of meeting it.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Chapter 3 — The Return */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection direction="right">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-8">
              Chapter Three
            </p>
            <h2
              className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              The return.
            </h2>
            <div className="space-y-6 text-cream/55 font-sans font-light text-base leading-relaxed">
              <p>
                Joey came home to MetroWest with something most contractors cannot claim: a direct, experiential understanding of what premium renovation looks like at the highest level — and the credentials to deliver it here.
              </p>
              <p>
                He holds an unrestricted Construction Supervisor License. He brings a Union-trained crew. He takes a limited number of projects each year — not because of capacity, but because of commitment. Every engagement is managed personally. Every detail is owned.
              </p>
              <p>
                McWhinnie Custom Builders does not compete on price. It competes on outcome. The homeowners Joey works with have spent years imagining what a space could become. His job — the one he has spent three decades preparing for — is to build it exactly right.
              </p>
            </div>
            <div className="mt-10 border-l-2 border-gold pl-6">
              <p
                className="text-xl font-serif font-light text-cream italic"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                &ldquo;The work speaks. It always has.&rdquo;
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.2}>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80"
                alt="McWhinnie Custom Builders — precision kitchen renovation MetroWest"
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {[
                { label: '30', sub: 'Years of Craft' },
                { label: 'CSL', sub: 'Unrestricted License' },
                { label: 'Local 40', sub: 'Union Trained' },
              ].map((stat) => (
                <div key={stat.label} className="bg-bg-2 border border-gold/10 p-4 text-center">
                  <p className="text-2xl font-serif font-light text-cream mb-1" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    {stat.label}
                  </p>
                  <p className="text-[8px] tracking-widest uppercase text-gold font-sans">{stat.sub}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-bg-3 border-y border-gold/10 section-py section-px">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-12">
              The Philosophy
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {philosophy.map((line, i) => (
              <AnimatedSection key={i} direction="up" delay={i * 0.1}>
                <div className="flex gap-6">
                  <span
                    className="text-5xl font-serif font-light text-gold/20 leading-none flex-shrink-0"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-cream/60 font-sans font-light text-base leading-relaxed pt-1">
                    {line}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py section-px">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection direction="none">
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              See the work that defines the standard.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/work" className="btn-outline inline-flex items-center gap-3">
                View selected work
                <ArrowRight size={14} />
              </Link>
              <Link href="/contact" className="btn-gold inline-flex items-center gap-3">
                Start a conversation
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
