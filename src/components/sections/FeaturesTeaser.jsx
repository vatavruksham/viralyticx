import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Send, TrendingUp } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const teaserFeatures = [
  {
    icon: CalendarClock,
    title: 'Smart Scheduling',
    description: 'Drop in a week of ideas and AI arranges every post across your platforms automatically.',
  },
  {
    icon: Send,
    title: 'Auto-Publish',
    description: 'Queued posts go out exactly on time, every time — no manual clicking required.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Insights',
    description: 'Track followers, engagement, and reach across every channel from one dashboard.',
  },
];

export default function FeaturesTeaser() {
  return (
    <section className="relative overflow-hidden bg-surface-50 py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 10% 50%, rgba(245,158,11,0.10), transparent 45%), radial-gradient(ellipse at 90% 40%, rgba(251,113,133,0.08), transparent 40%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Features"
            title="Everything You Need to Publish and Grow"
            subtitle="From smart scheduling to growth insights — tools that help you post everywhere without doing it all by hand."
          />
        </AnimateOnScroll>

        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {teaserFeatures.map((feature, index) => (
            <AnimateOnScroll key={feature.title} delay={index * 100}>
              <div className="glass-card h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-secondary/15">
                  <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-primary">
                  0{index + 1}
                </p>
                <h3 className="mb-2 font-display text-lg font-bold text-ink">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{feature.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={300}>
          <div className="mt-10 text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-light"
            >
              Explore all features
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
