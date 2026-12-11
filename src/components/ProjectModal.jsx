import { useEffect } from 'react';
import { Cpu, ExternalLink, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isMint = project.statusTone === 'mint';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 dark:bg-black/75 backdrop-blur-sm"
    >
      <div className="nb-card rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-ink dark:border-inkLight">
          <div>
            <span
              className={`nb-pill px-2.5 py-1 rounded-full mb-2.5 ${
                isMint
                  ? 'bg-mint/25 dark:bg-mint/20 text-ink dark:text-inkLight'
                  : 'bg-mustard/40 dark:bg-mustard/25 text-ink dark:text-inkLight'
              }`}
            >
              {project.status}
            </span>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-inkLight"
            >
              {project.title} — System Specs
            </h3>
            <p className="font-mono text-xs text-ink/70 dark:text-inkLight/70 mt-1">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="nb-btn w-9 h-9 rounded-lg bg-paper dark:bg-charcoal text-ink dark:text-inkLight shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div className="nb-border rounded-xl p-4 bg-paper dark:bg-charcoal">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amberAccent dark:text-mustard mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>Architecture Overview</span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-ink/85 dark:text-inkLight/85">
              {project.specs?.architecture}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink/75 dark:text-inkLight/75 mb-2.5">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="nb-pill px-3 py-1 rounded-full bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink/75 dark:text-inkLight/75 mb-2.5">
              Key Engineering Decisions
            </h4>
            <ul className="space-y-2.5">
              {project.specs?.decisions.map((decision) => (
                <li
                  key={decision}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85 dark:text-inkLight/85"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-amberAccent dark:bg-mustard border border-ink dark:border-inkLight mt-2 shrink-0"
                  />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t-2 border-ink dark:border-inkLight flex flex-wrap items-center justify-end gap-3">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn px-4 py-2 rounded-lg bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight font-mono text-sm"
          >
            /code
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn px-4 py-2 rounded-lg bg-mustard text-ink font-mono text-sm"
          >
            <span>/live-demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
