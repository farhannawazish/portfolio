import { Award, GraduationCap, Trophy } from 'lucide-react';
import { milestones } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const milestoneIcons = {
  Education: GraduationCap,
  Achievement: Trophy,
  Certification: Award,
};

export default function MilestonesSection() {
  return (
    <section id="milestones" className="scroll-mt-20 py-10 sm:py-14">
      <SectionHeader
        eyebrow="MILESTONES"
        title="Education & Achievements"
        subtitle="Academic foundation, hackathons & certifications"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((milestone) => {
            const Icon = milestoneIcons[milestone.tag] || Award;
            const isAchievement = milestone.tag === 'Achievement';

            return (
              <article
                key={milestone.id}
                className="nb-card rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-lg border-2 border-ink dark:border-inkLight bg-paper dark:bg-charcoal text-ink dark:text-inkLight flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>

                    <span
                      className={`nb-pill px-3 py-1 rounded-full ${
                        isAchievement
                          ? 'bg-mint/25 dark:bg-mint/20 text-ink dark:text-inkLight'
                          : 'bg-mustard/40 dark:bg-mustard/25 text-ink dark:text-inkLight'
                      }`}
                    >
                      {milestone.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-ink dark:text-inkLight">
                    {milestone.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs font-semibold text-amberAccent dark:text-mustard">
                    {milestone.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-inkLight/80">
                    {milestone.description}
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-ink/15 dark:border-inkLight/15">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/70 dark:text-inkLight/70">
                    {milestone.tag}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
