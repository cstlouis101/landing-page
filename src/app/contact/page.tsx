'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const projectTypes = [
  'Custom Kitchen',
  'Architectural Millwork & Built-Ins',
  'Whole-Home Renovation',
  'Addition & Structural Expansion',
  'Premium Finish Work',
  'Other / Not Sure Yet',
];

const budgetRanges = [
  '$150K – $250K',
  '$250K – $500K',
  '$500K – $1M',
  '$1M+',
  'Prefer to discuss',
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
    isDesigner: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className="section-py pt-40 md:pt-48 section-px">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="none">
            <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
              Get In Touch
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} direction="up">
            <h1
              className="text-5xl md:text-7xl font-serif font-light text-cream leading-[1.05] mb-8 max-w-3xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Let&rsquo;s talk about what you&rsquo;re building.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.35} direction="up">
            <p className="text-cream/50 font-sans font-light text-base md:text-lg leading-relaxed max-w-2xl">
              We take on a limited number of projects each year. If you are planning a significant renovation in MetroWest or Greater Boston, we would like to hear about it.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <div className="gold-line mx-16" />

      <section className="section-py section-px">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Contact info */}
          <AnimatedSection direction="right" className="lg:col-span-2">
            <div className="space-y-12">
              <div>
                <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
                  Direct Contact
                </p>
                <div className="space-y-5">
                  <a
                    href="mailto:joey@mcwhinniecustombuilders.com"
                    className="flex items-start gap-4 group"
                  >
                    <Mail size={15} className="text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[9px] tracking-widest uppercase text-cream/30 font-sans mb-1">Email</p>
                      <p className="text-cream/70 text-sm font-sans group-hover:text-gold transition-colors">
                        joey@mcwhinniecustombuilders.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="tel:+15085550100"
                    className="flex items-start gap-4 group"
                  >
                    <Phone size={15} className="text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[9px] tracking-widest uppercase text-cream/30 font-sans mb-1">Phone</p>
                      <p className="text-cream/70 text-sm font-sans group-hover:text-gold transition-colors">
                        (508) 555-0100
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <MapPin size={15} className="text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[9px] tracking-widest uppercase text-cream/30 font-sans mb-1">Based In</p>
                      <p className="text-cream/70 text-sm font-sans">
                        Medway, MA<br />
                        <span className="text-cream/40">Serving MetroWest &amp; Greater Boston</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gold/10 pt-10">
                <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-6">
                  Service Area
                </p>
                <p className="text-cream/45 font-sans font-light text-sm leading-relaxed">
                  Medway · Medfield · Westwood · Wellesley · Dover · Needham · Newton · Brookline · and surrounding communities throughout MetroWest and Greater Boston.
                </p>
              </div>

              <div className="border-t border-gold/10 pt-10">
                <p className="text-[10px] tracking-widest2 uppercase text-gold font-sans mb-4">
                  For Designers &amp; Architects
                </p>
                <p className="text-cream/45 font-sans font-light text-sm leading-relaxed mb-6">
                  We work closely with interior designers and residential architects throughout MetroWest and Greater Boston. If you are evaluating builders for a current project or building your referral network, we would welcome a conversation.
                </p>
                <p className="text-[10px] tracking-widest uppercase text-cream/30 font-sans">
                  Mark your inquiry as a designer or architect below.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection direction="left" delay={0.2} className="lg:col-span-3">
            {submitted ? (
              <div className="border border-gold/20 p-12 text-center">
                <p
                  className="text-4xl font-serif font-light text-cream mb-4"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Thank you.
                </p>
                <p className="text-cream/50 font-sans font-light text-base leading-relaxed mb-8">
                  We&rsquo;ve received your message and will be in touch within two business days. We look forward to learning about your project.
                </p>
                <Link href="/" className="btn-outline inline-flex items-center gap-3">
                  Back to home
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="First & Last Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(508) 000-0000"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      placeholder="Town, MA"
                      value={formState.location}
                      onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                    Project Type *
                  </label>
                  <select
                    required
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                    className="w-full"
                  >
                    <option value="">Select a project type</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Estimated Budget
                    </label>
                    <select
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full"
                    >
                      <option value="">Select a range</option>
                      {budgetRanges.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                      Ideal Start Timeline
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Spring 2025, ASAP, Flexible"
                      value={formState.timeline}
                      onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] tracking-widest uppercase text-cream/40 font-sans mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your vision — what you're imagining, what you've been living with, what success looks like."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full resize-none"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="isDesigner"
                    checked={formState.isDesigner}
                    onChange={(e) => setFormState({ ...formState, isDesigner: e.target.checked })}
                    className="mt-1 flex-shrink-0"
                    style={{ width: '16px', height: '16px', accentColor: '#c9a870' }}
                  />
                  <label htmlFor="isDesigner" className="text-[11px] font-sans text-cream/40 leading-relaxed cursor-pointer">
                    I am an interior designer or residential architect inquiring about a client project or referral partnership.
                  </label>
                </div>

                <button type="submit" className="btn-gold w-full justify-center gap-3 py-4">
                  Send Your Inquiry
                  <ArrowRight size={14} />
                </button>

                <p className="text-[10px] text-cream/25 font-sans text-center leading-relaxed">
                  We respond to all inquiries within two business days. We take on a limited number of projects annually and will be honest about fit.
                </p>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
