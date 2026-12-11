import { useState } from 'react';
import { Cpu, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';
import { GitHubIcon } from './SocialIcons';

function MandiSathiMockup() {
  return (
    <div className="w-full h-full p-3 flex flex-col justify-between gap-2 bg-paper dark:bg-charcoal">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2">
          <div className="flex items-center justify-between">
            <span className="h-2 w-8 rounded bg-ink/70 dark:bg-inkLight/70" />
            <span className="px-1.5 py-0.5 rounded bg-mint text-ink font-mono text-[9px] font-bold">
              +4.2%
            </span>
          </div>
          <div className="mt-2 h-2.5 w-12 rounded bg-mustard border border-ink dark:border-inkLight" />
        </div>
        <div className="rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2">
          <div className="flex items-center justify-between">
            <span className="h-2 w-9 rounded bg-ink/70 dark:bg-inkLight/70" />
            <span className="px-1.5 py-0.5 rounded bg-mustard text-ink font-mono text-[9px] font-bold">
              MANDI
            </span>
          </div>
          <div className="mt-2 h-2.5 w-10 rounded bg-mint border border-ink dark:border-inkLight" />
        </div>
      </div>

      <div className="flex-1 rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2.5 flex items-end justify-between gap-1.5">
        <div className="w-full h-[45%] rounded-t bg-ink/20 dark:bg-inkLight/20 border border-ink dark:border-inkLight" />
        <div className="w-full h-[75%] rounded-t bg-mustard border border-ink dark:border-inkLight" />
        <div className="w-full h-[60%] rounded-t bg-ink/20 dark:bg-inkLight/20 border border-ink dark:border-inkLight" />
        <div className="w-full h-[92%] rounded-t bg-mint border border-ink dark:border-inkLight" />
        <div className="w-full h-[68%] rounded-t bg-mustard border border-ink dark:border-inkLight" />
      </div>
    </div>
  );
}

function BookBoundMockup() {
  return (
    <div className="w-full h-full p-3 flex flex-col gap-2 bg-paper dark:bg-charcoal">
      {[
        { tagBg: 'bg-mustard', widths: ['w-3/4', 'w-1/2'] },
        { tagBg: 'bg-mint', widths: ['w-2/3', 'w-3/5'] },
      ].map((post, idx) => (
        <div
          key={idx}
          className="flex-1 rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2.5 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-full border border-ink dark:border-inkLight bg-mustard shrink-0" />
              <span className="h-2 w-14 rounded bg-ink/70 dark:bg-inkLight/70" />
            </div>
            <span
              className={`h-3 w-10 rounded-full border border-ink dark:border-inkLight ${post.tagBg}`}
            />
          </div>
          <div className="space-y-1.5 mt-1.5">
            <div className={`h-2 ${post.widths[0]} rounded bg-ink/80 dark:bg-inkLight/80`} />
            <div className={`h-1.5 ${post.widths[1]} rounded bg-ink/25 dark:bg-inkLight/25`} />
          </div>
        </div>
      ))}
    </div>
  );
}

function AirDeckMockup() {
  return (
    <div className="w-full h-full p-3 grid grid-cols-2 grid-rows-2 gap-2 bg-paper dark:bg-charcoal">
      <div className="col-span-2 rounded-lg border-2 border-ink dark:border-inkLight bg-mustard p-2.5 flex items-center justify-between">
        <div className="space-y-1.5">
          <div className="h-2.5 w-20 rounded bg-ink" />
          <div className="h-1.5 w-14 rounded bg-ink/50" />
        </div>
        <span className="px-2 py-0.5 rounded-full border border-ink bg-mint text-ink font-mono text-[9px] font-bold">
          SYNCED
        </span>
      </div>

      <div className="rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2 flex flex-col justify-between">
        <span className="w-2 h-2 rounded-full bg-mint border border-ink dark:border-inkLight" />
        <div className="space-y-1">
          <div className="h-2 w-4/5 rounded bg-ink/70 dark:bg-inkLight/70" />
          <div className="h-1.5 w-1/2 rounded bg-ink/25 dark:bg-inkLight/25" />
        </div>
      </div>

      <div className="rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark p-2 flex flex-col justify-between">
        <span className="w-2 h-2 rounded-full bg-mustard border border-ink dark:border-inkLight" />
        <div className="space-y-1">
          <div className="h-2 w-3/4 rounded bg-ink/70 dark:bg-inkLight/70" />
          <div className="h-1.5 w-2/3 rounded bg-ink/25 dark:bg-inkLight/25" />
        </div>
      </div>
    </div>
  );
}

function TaskTrackMockup() {
  return (
    <div className="w-full h-full p-3 flex flex-col justify-between gap-1.5 bg-paper dark:bg-charcoal">
      {[
        { done: true, pill: 'bg-mint', bar: 'w-2/3' },
        { done: false, pill: 'bg-mustard', bar: 'w-3/4' },
        { done: false, pill: 'bg-ink/20 dark:bg-inkLight/20', bar: 'w-1/2' },
      ].map((task, idx) => (
        <div
          key={idx}
          className="flex-1 rounded-lg border-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark px-2.5 py-1.5 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span
              className={`w-3.5 h-3.5 rounded border-[1.5px] border-ink dark:border-inkLight shrink-0 ${
                task.done ? 'bg-mint' : 'bg-paper dark:bg-charcoal'
              }`}
            />
            <span className={`h-2 ${task.bar} rounded bg-ink/75 dark:bg-inkLight/75`} />
          </div>
          <span
            className={`h-3 w-9 rounded-full border border-ink dark:border-inkLight shrink-0 ${task.pill}`}
          />
        </div>
      ))}
    </div>
  );
}

const projectMockups = {
  'mandi-sathi': MandiSathiMockup,
  'book-bound': BookBoundMockup,
  airdeck: AirDeckMockup,
  tasktrack: TaskTrackMockup,
};

function BrowserPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Mockup = projectMockups[project.id] || MandiSathiMockup;

  return (
    <div className="sm:w-5/12 shrink-0 flex flex-col justify-center">
      <div className="nb-border rounded-xl overflow-hidden bg-paper dark:bg-charcoal flex flex-col">
        <div className="px-3 py-2 border-b-2 border-ink dark:border-inkLight bg-cardLight dark:bg-cardDark flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-ink dark:bg-inkLight border border-ink dark:border-inkLight" />
          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
          <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-ink dark:border-inkLight" />
        </div>

        <div className="aspect-video w-full bg-paper dark:bg-charcoal overflow-hidden">
          {project.previewImage && !imgFailed ? (
            <img
              src={project.previewImage}
              alt={`${project.title} preview`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Mockup />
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
                    <span
                      className={`nb-pill px-2.5 py-0.5 rounded-full mb-2.5 ${
                        isMint
                          ? 'bg-mint/25 dark:bg-mint/20 text-ink dark:text-inkLight'
                          : 'bg-mustard/40 dark:bg-mustard/25 text-ink dark:text-inkLight'
                      }`}
                    >
                      {project.status}
                    </span>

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

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3 py-1.5 rounded-lg bg-mustard text-ink text-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn px-3 py-1.5 rounded-lg bg-cardLight dark:bg-charcoal text-ink dark:text-inkLight text-xs"
                    >
                      <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>View Code</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="nb-btn px-3 py-1.5 rounded-lg bg-paper dark:bg-cardDark text-ink dark:text-inkLight text-xs"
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
