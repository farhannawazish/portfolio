import { Database, Layers, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const categoryIcons = {
  frontend: Layers,
  backend: Server,
  'database-cloud': Database,
  'tools-linux': Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-10 sm:py-14">
      <SectionHeader
        eyebrow="TECH STACK"
        title="Skills"
        subtitle="Core languages, frameworks, and tooling"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Layers;

            return (
              <div
                key={category.id}
                className="nb-card rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3 pb-3 border-b-2 border-ink/15 dark:border-inkLight/15">
                  <span className="w-9 h-9 rounded-lg border-2 border-ink dark:border-inkLight bg-mustard text-ink flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink dark:text-inkLight">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="nb-pill px-3 py-1 rounded-full bg-paper dark:bg-charcoal text-ink dark:text-inkLight shadow-brutal-sm dark:shadow-brutal-sm-dark transition-all duration-150 hover:-translate-y-0.5 hover:bg-mustard hover:text-ink dark:hover:bg-mustard dark:hover:text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
