import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy, Download } from 'lucide-react';
import { heroData } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(heroData.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = heroData.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="top" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10">
      <div className="nb-card rounded-2xl p-6 sm:p-10 md:p-12">
        <div className="nb-pill px-3.5 py-1.5 rounded-full bg-mint/25 dark:bg-mint/20 text-ink dark:text-inkLight mb-6">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-mint border border-ink dark:border-inkLight"
          />
          <span>{heroData.status}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.02em] leading-[1.08] text-ink dark:text-inkLight">
          {heroData.name}
        </h1>

        <p className="mt-3 font-display text-lg sm:text-xl font-semibold text-amberAccent dark:text-mustard">
          {heroData.role}
        </p>

        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-ink/80 dark:text-inkLight/80">
          {heroData.bio}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="nb-btn px-4 py-2 rounded-lg bg-mustard text-ink font-mono text-sm"
          >
            <span>/view-projects</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={heroData.resumeUrl}
            download="Md_Farhan_Nawazish_Resume.pdf"
            className="nb-btn px-4 py-2 rounded-lg bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight font-mono text-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>/resume</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address to clipboard"
            className={`nb-btn px-4 py-2 rounded-lg font-mono text-xs sm:text-sm max-w-full ${
              copied
                ? 'bg-mint text-ink'
                : 'bg-paper dark:bg-charcoal text-ink dark:text-inkLight'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{heroData.email}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
