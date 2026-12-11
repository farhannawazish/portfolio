export default function SectionHeader({ eyebrow, title }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-7">
      <div className="flex flex-col items-start gap-2.5">
        <span className="inline-flex items-center w-fit px-4 py-1.5 rounded-lg bg-mustard text-ink font-mono text-xs font-bold tracking-wide border-2 border-ink dark:border-inkLight shadow-[3px_3px_0px_#111827] dark:shadow-[3px_3px_0px_#F4F4F5]">
          {eyebrow}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ink dark:text-inkLight">
          {title}
        </h2>
      </div>
    </div>
  );
}
