import { ArrowUpRight } from 'lucide-react';
import { profiles } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SocialIcon } from './SocialIcons';

export default function ProfilesSection() {
  return (
    <section id="profiles" className="scroll-mt-24 py-10 sm:py-14">
      <SectionHeader eyebrow="/profiles" title="Coding & Social" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profiles.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-card nb-press rounded-2xl p-6 flex flex-col h-full group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-10 h-10 rounded-lg border-2 border-ink dark:border-inkLight bg-paper dark:bg-charcoal text-ink dark:text-inkLight flex items-center justify-center group-hover:bg-mustard group-hover:text-ink transition-colors">
                  <SocialIcon id={profile.id} className="w-4 h-4" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-ink dark:text-inkLight">
                {profile.platform}
              </h3>

              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amberAccent dark:text-mustard">
                {profile.category}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink/80 dark:text-inkLight/80 flex-1">
                {profile.highlight}
              </p>

              <div className="mt-5 pt-3 border-t-2 border-ink/15 dark:border-inkLight/15 flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-ink dark:text-inkLight truncate">
                  {profile.handle}
                </span>
                <span className="inline-flex items-center gap-1 shrink-0 bg-amber-400 text-ink border-2 border-ink dark:border-inkLight shadow-[2px_2px_0px_#111827] dark:shadow-[2px_2px_0px_#F4F4F5] px-3 py-1 rounded-lg font-display text-xs font-semibold">
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
