import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Selected Work',
  description:
    'A portfolio built over three decades. Custom kitchens, architectural millwork, and whole-home renovations for homeowners who refused to accept ordinary.',
};

const projects = [
  {
    id: 'wellesley-kitchen',
    name: 'Wellesley Kitchen',
    location: 'Wellesley, MA',
    type: 'Custom Kitchen',
    year: '2024',
    aspiration:
      'A couple who had spent twelve years eating around a kitchen that never fit how they lived — finally building the one that does.',
    paragraphs: [
      'The brief was precise: a kitchen that could handle serious cooking, a range with real depth, island seating for six, and cabinetry that read as furniture rather than millwork. Every decision was made with the countertop stone as the anchor.',
      'We built custom cabinetry in painted maple with inset doors, fitted to 1/32&quot; reveal tolerances. The island received book-matched quartzite with a waterfall edge. The hood surround was site-built in two stages to allow the tile setter access from both directions.',
      'The result is a kitchen that has been used daily for nine months without a single call-back.',
    ],
    detail: 'The reveal gap on every cabinet door: 3/32 of an inch. Every cabinet. Every door.',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=80',
    alt: 'Custom kitchen renovation Wellesley MA with bespoke cabinetry and quartzite island',
    wide: true,
  },
  {
    id: 'newton-library',
    name: 'Newton Library & Built-Ins',
    location: 'Newton, MA',
    type: 'Architectural Millwork',
    year: '2023',
    aspiration:
      'A home office that finally felt like the room the architect had drawn ten years ago when the house was built.',
    paragraphs: [
      'Floor-to-ceiling built-ins in white oak with integrated ladder rail, floating desk surface, and a concealed Murphy bed panel for guests. The millwork was designed to work with the existing window trim and base — disappearing into the architecture rather than interrupting it.',
      'Site conditions revealed a post in the wall cavity that required a design modification mid-project. The panel layout was adjusted; the result reads as intentional.',
    ],
    detail: 'The right millwork does not announce itself. It simply makes a room feel exactly right.',
    img: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
    imgSecondary: null,
    alt: 'Floor to ceiling white oak built-ins and architectural millwork Newton MA',
    wide: false,
  },
  {
    id: 'medfield-whole-home',
    name: 'Medfield Whole-Home Renovation',
    location: 'Medfield, MA',
    type: 'Whole-Home Renovation',
    year: '2023',
    aspiration:
      'A family who had bought a 1960s colonial knowing it needed everything — and wanted to do it once, correctly.',
    paragraphs: [
      'A full gut renovation across 3,400 square feet: new structural beam to open the first floor, relocated staircase, kitchen, three baths, primary suite addition, and complete mechanical replacement. Timeline was set at eleven months. It finished in ten.',
      'Joey managed every sub-trade personally. Communication with the clients was weekly, written, and specific. When the plumber discovered a deteriorated cast iron main that would add two weeks, the client had options within 48 hours.',
      'The family moved in for Thanksgiving. They had set that as the goal in the first conversation. We held it.',
    ],
    detail: 'Full attention. Single point of accountability. Every detail owned.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80',
    imgSecondary: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80',
    alt: 'Luxury whole-home renovation Medfield MA open plan living',
    wide: true,
  },
  {
    id: 'dover-primary-suite',
    name: 'Dover Primary Suite',
    location: 'Dover, MA',
    type: 'Addition & Premium Finish',
    year: '2022',
    aspiration:
      'A primary suite addition that felt like it had always been there — not a box attached to the back of the house.',
    paragraphs: [
      'A 650 sq ft addition over an existing garage, with a new primary bedroom, spa bath, and dressing room. The exterior was matched to the existing clapboard profile using custom-milled stock — something that required sourcing from a mill in Vermont.',
      'The interior was designed by an architect from Wellesley. Our job was to protect her design intent through construction. Every soffit height, every niche depth, every floor transition was verified against the drawings before execution.',
    ],
    detail: 'The transition between old and new is managed precisely — so the result reads as a home that was always this size.',
    img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80',
    imgSecondary: null,
    alt: 'Primary suite addition Dover MA luxury bathroom and bedroom',
    wide: false,
  },
  {
    id: 'westwood-kitchen-millwork',
    name: 'Westwood Kitchen & Pantry',
    location: 'Westwood, MA',
    type: 'Custom Kitchen',
    year: '2022',
    aspiration:
      'A kitchen designed around a La Cornue range the clients had purchased two years before they were ready to build — and saved for the room that would finally do it justice.',
    paragraphs: [
      'The range dictated everything: the hood height, the stone surround, the island proportion, the drawer configuration on each side. We built the cabinetry in painted cherry with unlacquered brass hardware — a combination that requires specific priming and paint adhesion work to hold long-term.',
      'A scullery pantry off the kitchen was added mid-project after the clients saw the framing open. The scope change was handled without a schedule impact.',
    ],
    detail: 'A kitchen built to last a generation, with the craft visible in every detail and invisible in every joint.',
    img: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=1200&q=80',
    imgSecondary: null,
    alt: 'Luxury custom kitchen Westwood MA with La Cornue range and painted cherry cabinetry',
    wide: false,
  },
];

export default function WorkPage() {
  return (
    <>
      {/* Header */}
      <section className="section-py section-px pt-40 md:pt-48">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              Portfolio
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} direction="up">
            <h1
              className="text-5xl md:text-7xl font-serif font-light text-cream leading-[1.05] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Selected work.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.35} direction="up">
            <p className="text-cream/50 font-sans font-light text-base md:text-lg leading-relaxed max-w-2xl">
              A portfolio built over three decades. Each project represents a client who trusted us with a vision — and received something they will live in for a generation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="gold-line mx-16" />

      {/* Projects */}
      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto space-y-32">
          {projects.map((project, idx) => (
            <AnimatedSection key={project.id} direction="up" delay={0.1}>
              <div className={`grid grid-cols-1 ${project.wide ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-12 lg:gap-16`}>
                {/* Images */}
                <div className={`${project.wide ? '' : 'lg:col-span-2'} space-y-4`}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.img}
                      alt={project.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {project.imgSecondary && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={project.imgSecondary}
                          alt={`${project.name} detail`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="bg-bg-3 border border-gold/10 flex items-center justify-center p-8">
                        <p
                          className="text-4xl font-serif font-light text-cream/20 italic text-center leading-snug"
                          style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                          &ldquo;{project.detail}&rdquo;
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Copy */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-[9px] tracking-widest2 uppercase text-gold font-sans">{project.type}</span>
                    <span className="text-cream/20">·</span>
                    <span className="text-[9px] tracking-widest uppercase text-cream/30 font-sans">{project.year}</span>
                  </div>
                  <h2
                    className="text-3xl md:text-4xl font-serif font-light text-cream leading-[1.15] mb-2"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {project.name}
                  </h2>
                  <p className="text-[10px] tracking-widest uppercase text-cream/30 font-sans mb-8">
                    {project.location}
                  </p>
                  <p className="text-cream/60 font-sans font-light text-sm leading-relaxed italic mb-6">
                    {project.aspiration}
                  </p>
                  {project.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-cream/45 font-sans font-light text-sm leading-relaxed mb-4"
                      dangerouslySetInnerHTML={{ __html: p }}
                    />
                  ))}
                  {!project.imgSecondary && (
                    <div className="mt-6 pt-6 border-t border-gold/10">
                      <p
                        className="text-cream/30 font-serif font-light italic text-base leading-relaxed"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        &ldquo;{project.detail}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {idx < projects.length - 1 && (
                <div className="gold-line mt-32" />
              )}
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bg-2 border-t border-gold/10 section-py section-px">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              Select Projects Only
            </p>
            <h2
              className="text-4xl md:text-5xl font-serif font-light text-cream leading-[1.2] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Your project starts with a conversation.
            </h2>
            <Link href="/contact" className="btn-outline inline-flex items-center gap-3">
              Let&rsquo;s talk
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
