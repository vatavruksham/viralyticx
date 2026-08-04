import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import SectionHeading from '../ui/SectionHeading';

const platformOptions = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'x', label: 'X' },
  { id: 'linkedin', label: 'LinkedIn' },
];

const cadences = [
  { id: '3', label: '3x / week' },
  { id: '5', label: '5x / week' },
  { id: '7', label: 'Daily' },
  { id: '14', label: '2x / day' },
];

const sampleNiches = [
  'Sustainable fashion brand',
  'B2B SaaS thought leadership',
  'Personal fitness coaching',
  'Local coffee shop',
  'Indie game studio',
];

const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const bestTimesByPlatform = {
  instagram: ['8:00 AM', '12:30 PM', '6:00 PM'],
  tiktok: ['7:30 AM', '1:00 PM', '9:00 PM'],
  x: ['9:00 AM', '3:00 PM', '7:30 PM'],
  linkedin: ['8:30 AM', '11:00 AM', '5:00 PM'],
};

function shorten(text, max = 52) {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (cleaned.length <= max) return cleaned;
  return `${cleaned.slice(0, max - 1).trim()}…`;
}

function buildSchedule(platforms, niche, cadence) {
  const nicheLabel = shorten(niche, 44);
  const postsPerWeek = parseInt(cadence, 10);
  const activePlatforms = platformOptions.filter((p) => platforms.includes(p.id));
  const list = activePlatforms.length ? activePlatforms : [platformOptions[0]];

  const angles = [
    `Tip for ${nicheLabel}`,
    `Behind the scenes — ${nicheLabel}`,
    `Trend take: ${nicheLabel}`,
    `Proof point for ${nicheLabel}`,
    `Hook post about ${nicheLabel}`,
    `Community question on ${nicheLabel}`,
    `CTA drop for ${nicheLabel}`,
  ];

  const totalSlots = Math.min(postsPerWeek, 14);
  const slotsPerDay = Math.max(1, Math.round(totalSlots / 7));

  const days = dayNames.map((day, dayIndex) => {
    const postsToday = dayIndex < totalSlots % 7 || totalSlots >= 7 ? slotsPerDay : Math.max(0, slotsPerDay - 1);
    const posts = Array.from({ length: Math.min(postsToday, list.length) || (postsToday > 0 ? 1 : 0) }).map(
      (_, i) => {
        const platform = list[i % list.length];
        const times = bestTimesByPlatform[platform.id] || bestTimesByPlatform.instagram;
        return {
          platform: platform.label,
          time: times[(dayIndex + i) % times.length],
          idea: angles[(dayIndex + i) % angles.length],
        };
      }
    );
    return { day, posts };
  });

  return {
    niche: nicheLabel,
    platforms: list.map((p) => p.label),
    postsPerWeek,
    reach: 60 + Math.min(list.length * 6, 24) + (postsPerWeek >= 7 ? 6 : 0),
    days,
  };
}

export default function AIDemo() {
  const [platforms, setPlatforms] = useState(['instagram', 'tiktok']);
  const [niche, setNiche] = useState('');
  const [cadence, setCadence] = useState('5');
  const [isGenerating, setIsGenerating] = useState(false);
  const [schedule, setSchedule] = useState(null);

  const togglePlatform = (id) => {
    setPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    if (!niche.trim() || platforms.length === 0) return;
    setIsGenerating(true);
    setSchedule(null);

    const nextNiche = niche.trim();
    const nextPlatforms = [...platforms];
    const nextCadence = cadence;

    setTimeout(() => {
      setSchedule(buildSchedule(nextPlatforms, nextNiche, nextCadence));
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-surface-50 py-20">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="AI Demo"
            title="Build a Schedule Grid Right Now"
            subtitle="Pick your platforms, describe your niche, and choose a cadence — watch AI lay out a full week of best-time posting slots."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-xl border border-primary/10 bg-surface-100/80 shadow-card backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-primary/10 bg-surface-200/60 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-secondary/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink-muted/40" />
                <span className="ml-3 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  viralyticx — schedule studio
                </span>
              </div>

              <div className="p-6 lg:p-8">
                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Platforms
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {platformOptions.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => togglePlatform(p.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          platforms.includes(p.id)
                            ? 'bg-primary text-surface-50 shadow-glow'
                            : 'border border-primary/15 bg-surface-200/50 text-ink-soft hover:border-primary/35'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Brand Niche
                  </label>
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="Describe your brand or niche..."
                    className="w-full rounded-md border border-surface-300 bg-surface-100 px-4 py-3 text-ink placeholder-ink-muted transition-all focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sampleNiches.map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setNiche(sample)}
                        className="rounded-md border border-transparent bg-surface-200/50 px-3 py-1 text-xs text-ink-soft transition-colors hover:border-primary/25 hover:bg-primary/10 hover:text-primary"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-ink-muted">
                    Posting Cadence
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {cadences.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCadence(c.id)}
                        className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                          cadence === c.id
                            ? 'bg-secondary text-surface-50 shadow-md'
                            : 'border border-primary/15 bg-surface-200/50 text-ink-soft hover:border-secondary/35'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={!niche.trim() || platforms.length === 0 || isGenerating}
                  className="btn-glow flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-dark py-3.5 font-semibold text-surface-50 transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Building Schedule...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Generate Schedule
                    </>
                  )}
                </button>

                {isGenerating && (
                  <div className="mt-6 overflow-hidden text-sm text-primary/80">
                    <p className="animate-pulse">▸ Analyzing "{shorten(niche, 40)}"...</p>
                    <p className="animate-pulse opacity-70">▸ Mapping best-time slots per platform...</p>
                    <p className="animate-pulse opacity-50">▸ Building weekly grid...</p>
                  </div>
                )}

                {schedule && (
                  <div className="mt-8 animate-fade-in">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
                          Generated Weekly Schedule
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">
                          For <span className="font-medium text-ink">"{schedule.niche}"</span>
                          {' · '}
                          {schedule.platforms.join(', ')}
                          {' · '}
                          {schedule.postsPerWeek}x / week
                        </p>
                      </div>
                      <div className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        Projected reach +{schedule.reach}%
                      </div>
                    </div>

                    <div className="rounded-xl border border-primary/15 bg-gradient-to-br from-primary/10 to-surface-100 p-5 text-ink sm:p-6">
                      <div className="mb-4 h-1 w-16 rounded bg-primary" />

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-7">
                        {schedule.days.map((d, index) => (
                          <div
                            key={d.day}
                            className="animate-slide-deck rounded-lg border border-primary/15 bg-surface-100/70 p-3"
                            style={{ animationDelay: `${index * 90}ms` }}
                          >
                            <h5 className="text-xs font-bold uppercase tracking-wide text-secondary">
                              {d.day}
                            </h5>
                            <div className="mt-2 space-y-1.5">
                              {d.posts.length === 0 && (
                                <p className="text-[10px] text-ink-muted">—</p>
                              )}
                              {d.posts.map((post, i) => (
                                <div
                                  key={`${post.platform}-${i}`}
                                  className="rounded-md bg-primary/10 px-2 py-1 text-[10px] leading-tight text-ink-soft"
                                >
                                  <span className="block font-semibold text-primary">
                                    {post.platform} · {post.time}
                                  </span>
                                  {post.idea}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4 text-center text-xs text-ink-muted">
                      Simulated preview personalized to your niche. Sign up to connect accounts and auto-publish.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
