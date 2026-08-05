import useDocumentTitle from '../hooks/useDocumentTitle';
import team from '../data/team';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import SectionHeading from '../components/ui/SectionHeading';

export default function About() {
  useDocumentTitle(
    'About',
    "Learn about Viralyticx's mission to make consistent, data-driven social growth accessible to every creator and brand through AI."
  );

  return (
    <div className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <SectionHeading
            eyebrow="About Viralyticx"
            title="Making Consistent Growth Accessible to Everyone"
            subtitle="We believe every creator and brand deserves a growth engine — without hiring a full social team to run it."
          />
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our Story</h3>
              <p className="text-ink-soft leading-relaxed mb-4">
                Viralyticx was founded in Miami in 2024 by growth marketers and AI engineers
                who kept hitting the same wall: publishing consistently across five platforms
                took hours every week, and switching between five different scheduling tools
                made it worse.
              </p>
              <p className="text-ink-soft leading-relaxed mb-4">
                We watched talented creators and lean marketing teams burn out on manual
                posting instead of strategy, while the brands that stayed consistent kept
                pulling ahead simply because they showed up more often, at the right times.
              </p>
              <p className="text-ink-soft leading-relaxed">
                So we built an AI growth engine that plans, schedules, and auto-publishes
                across every channel from one queue — and tells you exactly what is working.
                Our mission is simple: help any brand grow everywhere, without the busywork.
              </p>
            </div>
          </div>
        </AnimateOnScroll>


        <AnimateOnScroll delay={150}>
          <div className="max-w-3xl mx-auto mb-20">
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              <h3 className="text-xl font-bold font-display text-ink mb-4">Our AI</h3>
              <p className="text-ink-soft leading-relaxed">
                Viralyticx uses predictive models for posting-time optimization, queue ranking, and growth analytics alongside AI-assisted copy. Scheduling and forecasting inference are packaged as a growth product for brands running their own channels.
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind Viralyticx"
            subtitle="A Miami-based team united by the belief that consistency, not luck, drives growth."
          />
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <AnimateOnScroll key={member.id} delay={index * 100}>
              <div className="glass-card rounded-xl p-6 text-center h-full hover:scale-[1.02] hover:shadow-card-hover transition-all duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-primary/30"
                  loading="lazy"
                />
                <h4 className="font-semibold font-display text-ink text-lg">{member.name}</h4>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-ink-soft leading-relaxed">{member.bio}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
