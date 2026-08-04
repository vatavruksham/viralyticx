import { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, CalendarClock } from 'lucide-react';
import Button from '../ui/Button';

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const enter = () =>
    `transition-all duration-700 ease-out motion-reduce:transition-none ${
      mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
    }`;
  const stagger = (ms) => ({ transitionDelay: mounted ? `${ms}ms` : '0ms' });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-surface-100 via-surface-50 to-surface-100">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(245,158,11,0.16),transparent_50%),radial-gradient(ellipse_at_85%_60%,rgba(251,113,133,0.14),transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,158,11,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.6) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface-100/80 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm backdrop-blur ${enter()}`}
              style={stagger(0)}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI Social Scheduling & Growth Engine
            </span>

            <h1
              className={`mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl ${enter()}`}
              style={stagger(80)}
            >
              Schedule & Grow Across Platforms{' '}
              <span className="gradient-text">with AI</span>
            </h1>

            <p
              className={`mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0 ${enter()}`}
              style={stagger(160)}
            >
              Publish automatically and grow your brand on every channel. Pick
              your platforms, set a cadence, and AI builds a smart posting
              queue with the best times to reach your audience.
            </p>

            <div
              className={`mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start ${enter()}`}
              style={stagger(240)}
            >
              <Button href="/#demo" size="lg" variant="primary">
                <span className="inline-flex items-center gap-2">
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  AI Demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Button>
              <Button href="/pricing" size="lg" variant="secondary">
                View Pricing
              </Button>
            </div>

            <p
              className={`mt-4 text-sm text-ink-muted ${enter()}`}
              style={stagger(300)}
            >
              No signup needed — test the live AI schedule builder below.
            </p>
          </div>

          <div className={`relative ${enter()}`} style={stagger(320)}>
            <div className="overflow-hidden rounded-3xl border border-primary/20 bg-surface-100/70 p-3 shadow-card backdrop-blur-xl">
              <img
                src="/images/hero/growth-scheduling-studio.jpg"
                alt="AI social growth studio showing a glowing content calendar with posts scheduled across platforms"
                loading="eager"
                className="aspect-video w-full rounded-2xl object-cover object-center"
              />
              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary/15 to-secondary/15 px-4 py-2.5 text-center text-sm font-medium text-ink-soft">
                <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Platforms + niche → AI-built weekly schedule</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
