import { useState } from 'react';
import { ExternalLink, Monitor } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';
import { GitHubIcon } from './SocialIcons';

function BrowserPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="sm:w-5/12 shrink-0 flex flex-col justify-center">
      <div className="nb-border rounded-xl overflow-hidden bg-paper dark:bg-charcoal flex flex-col">
        <div className="px-3 py-2 border-b-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-ink dark:bg-inkLight border border-ink dark:border-inkLight" />
          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
        </div>

        <div className="aspect-video w-full bg-paper dark:bg-charcoal flex items-center justify-center overflow-hidden">
          {project.previewImage && !imgFailed ? (
            <img
              src={project.previewImage}
              alt={`${project.title} preview`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(#11182722_1px,transparent_1px)] dark:bg-[radial-gradient(#F4F4F522_1px,transparent_1px)] [background-size:14px_14px]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark font-mono text-xs font-semibold text-ink/80 dark:text-inkLight/80 shadow-brutal-sm dark:shadow-brutal-sm-dark">
                <Monitor className="w-3.5 h-3.5 text-amberAccent dark:text-mustard" />
                <span>/{project.id}</span>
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
    <section id="projects" className="scroll-mt-24 py-10 sm:py-14">
      <SectionHeader eyebrow="/projects" title="Featured Projects" />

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
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`nb-pill px-2.5 py-0.5 rounded-full ${
                          isMint
                            ? 'bg-mint/25 dark:bg-mint/20 text-ink dark:text-inkLight'
                            : 'bg-mustard/40 dark:bg-mustard/25 text-ink dark:text-inkLight'
                        }`}
                      >
                        {project.status}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-mono text-xs font-semibold text-ink/75 dark:text-inkLight/75 underline decoration-2 underline-offset-4 hover:text-amberAccent dark:hover:text-mustard transition-colors"
                      >
                        /specs
                      </button>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink dark:text-inkLight">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-snug text-ink/80 dark:text-inkLight/80">
                      {project.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full border-2 border-ink/80 dark:border-inkLight/80 bg-paper dark:bg-charcoal text-ink dark:text-inkLight"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3.5 py-1.5 rounded-lg bg-mustard text-ink font-mono text-xs sm:text-sm"
                    >
                      <span>/live-demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3.5 py-1.5 rounded-lg bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight font-mono text-xs sm:text-sm"
                    >
                      <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>/code</span>
                    </a>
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
