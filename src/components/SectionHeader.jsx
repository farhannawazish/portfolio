export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
      <div className="inline-flex flex-wrap items-center gap-2.5 self-start max-w-full bg-mustard text-ink border-y-2 border-r-2 border-l-0 border-ink dark:border-inkLight rounded-r-full py-2.5 pr-6 pl-4 sm:pl-6 lg:pl-[max(1.5rem,calc((100%-72rem)/2+1.5rem))] shadow-brutal dark:shadow-brutal-dark">
        <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 bg-paper dark:bg-charcoal text-ink dark:text-inkLight border-2 border-ink dark:border-inkLight rounded-full">
          {eyebrow}
        </span>
        <span aria-hidden="true" className="font-display font-bold text-ink/60">
          —
        </span>
        <h2 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className="font-mono text-xs sm:text-sm text-ink/75 dark:text-inkLight/75 px-4 sm:px-6 lg:pl-0 lg:pr-[max(1.5rem,calc((100%-72rem)/2+1.5rem))]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
