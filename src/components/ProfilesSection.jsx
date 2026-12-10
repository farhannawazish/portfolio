import { ArrowUpRight, Code2, Terminal } from 'lucide-react';
import { profiles } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function ProfileIcon({ id }) {
  if (id === 'linkedin') return <LinkedInIcon />;
  if (id === 'github') return <GitHubIcon />;
  if (id === 'leetcode') return <Code2 className="w-4 h-4" />;
  return <Terminal className="w-4 h-4" />;
}

export default function ProfilesSection() {
  return (
    <section id="profiles" className="scroll-mt-20 py-10 sm:py-14">
      <SectionHeader
        eyebrow="PROFILES"
        title="Coding & Social"
        subtitle="Where I build, solve, and connect"
      />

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
                  <ProfileIcon id={profile.id} />
                </span>
                <ArrowUpRight className="w-4 h-4 text-ink/60 dark:text-inkLight/60 group-hover:text-ink dark:group-hover:text-inkLight transition-colors" />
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

              <div className="mt-5 pt-3 border-t-2 border-ink/15 dark:border-inkLight/15 flex items-center justify-between font-mono text-xs font-semibold text-ink dark:text-inkLight">
                <span className="truncate">{profile.handle}</span>
                <span className="text-amberAccent dark:text-mustard">Visit</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
