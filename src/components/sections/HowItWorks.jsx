import { Link2, Sparkles, Rocket } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Connect Your Platforms',
    description:
      'Link Instagram, TikTok, X, LinkedIn, and more in a few clicks. Tell AI your niche and how often you want to post.',
    icon: Link2,
  },
  {
    number: '02',
    title: 'AI Builds Your Calendar',
    description:
      'AI arranges a full week of posts across every channel, timed for peak engagement with cross-post formatting handled automatically.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Publish & Grow',
    description:
      'Approve the queue once and let auto-publish take it from there. Track growth insights as your reach compounds week over week.',
    icon: Rocket,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden bg-surface-100 py-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="How It Works"
            title="From Idea to Published in 3 Steps"
            subtitle="A simple flow that turns a content plan into a fully scheduled, auto-publishing calendar."
          />
        </AnimateOnScroll>

        <div className="relative mt-4 grid gap-8 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-primary/25 via-secondary/40 to-primary/25 lg:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => (
            <AnimateOnScroll key={step.number} delay={index * 120}>
              <div className="relative text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-surface-50 shadow-glow">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-primary">
                  {step.number}
                </p>
                <h3 className="mb-3 font-display text-xl font-bold text-ink">{step.title}</h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
