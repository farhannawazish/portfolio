import { useState } from 'react';
import { Cpu, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="w-3.5 h-3.5 shrink-0"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function BrowserPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="sm:w-5/12 shrink-0 flex flex-col">
      <div className="nb-border rounded-xl overflow-hidden bg-paper dark:bg-charcoal flex flex-col h-full min-h-[200px]">
        <div className="px-3 py-2 border-b-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-ink dark:bg-inkLight border border-ink dark:border-inkLight" />
            <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
            <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
          </div>
          <span className="font-mono text-[10px] text-ink/65 dark:text-inkLight/65 truncate">
            {project.id}.app
          </span>
        </div>

        <div className="relative flex-1 min-h-[168px] bg-paper dark:bg-charcoal flex items-center justify-center overflow-hidden">
          {project.previewImage && !imgFailed ? (
            <img
              src={project.previewImage}
              alt={`${project.title} preview`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full p-4 flex flex-col justify-between bg-paper dark:bg-charcoal">
              <div>
                <span className="inline-block font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-ink dark:border-inkLight rounded bg-mustard text-ink">
                  {project.tech[0]}
                </span>
                <p className="mt-2.5 font-display text-lg font-bold text-ink dark:text-inkLight">
                  {project.title}
                </p>
                <p className="text-xs text-ink/70 dark:text-inkLight/70 line-clamp-2">
                  {project.subtitle}
                </p>
              </div>

              <div className="space-y-1.5 pt-3" aria-hidden="true">
                <div className="h-2 w-4/5 rounded bg-ink/15 dark:bg-inkLight/15" />
                <div className="h-2 w-3/5 rounded bg-ink/10 dark:bg-inkLight/10" />
                <div className="flex gap-1.5 pt-1">
                  <span className="h-4 w-12 rounded border border-ink/40 dark:border-inkLight/40 bg-mint/30" />
                  <span className="h-4 w-10 rounded border border-ink/40 dark:border-inkLight/40 bg-mustard/40" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-20 py-10 sm:py-14">
      <SectionHeader
        eyebrow="MY PROJECTS"
        title="Featured Projects"
        subtitle="Selected full-stack & AI/ML engineering work"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => {
            const isMint = project.statusTone === 'mint';

            return (
              <article
                key={project.id}
                className="nb-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
              >
                <BrowserPreview project={project} />

                <div className="sm:w-7/12 flex flex-col justify-between gap-4 min-w-0">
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

                    <h3 className="font-display text-2xl font-bold text-ink dark:text-inkLight">
                      {project.title}
                    </h3>

                    <p className="font-mono text-xs text-ink/70 dark:text-inkLight/70 mt-0.5">
                      {project.subtitle}
                    </p>

                    <ul className="mt-3 space-y-2">
                      {project.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm leading-snug text-ink/85 dark:text-inkLight/85"
                        >
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full bg-amberAccent dark:bg-mustard border border-ink dark:border-inkLight mt-1.5 shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3.5 py-2 rounded-lg bg-mustard text-ink text-xs sm:text-sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3.5 py-2 rounded-lg bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight text-xs sm:text-sm"
                    >
                      <GitHubIcon />
                      <span>View Code</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="nb-btn px-3 py-2 rounded-lg bg-paper dark:bg-cardDark text-ink dark:text-inkLight font-mono text-xs sm:text-sm"
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Specs</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
