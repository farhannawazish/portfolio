import { ArrowUp } from 'lucide-react';
import { profiles } from '../data/portfolioData';
import { SocialIcon } from './SocialIcons';

const footerSocialOrder = ['linkedin', 'github', 'leetcode', 'codechef'];

export default function Footer() {
  const orderedSocials = footerSocialOrder
    .map((id) => profiles.find((profile) => profile.id === id))
    .filter(Boolean);

  return (
    <footer className="border-t-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink/80 dark:text-inkLight/80 text-center sm:text-left">
          © 2026 Md Farhan Nawazish · Built with React &amp; Tailwind CSS
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {orderedSocials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.platform}
              title={social.platform}
              className="w-9 h-9 rounded-lg border-2 border-ink dark:border-inkLight bg-paper dark:bg-charcoal text-ink dark:text-inkLight flex items-center justify-center hover:bg-mustard hover:text-ink transition-colors"
            >
              <SocialIcon id={social.id} className="w-4 h-4" />
            </a>
          ))}

          <a
            href="#top"
            className="nb-btn px-3 py-1.5 rounded-lg bg-mustard text-ink font-mono text-xs"
          >
            <span>/top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
