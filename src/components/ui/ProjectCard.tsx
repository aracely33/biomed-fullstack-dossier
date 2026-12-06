import { ArrowUpRight, Lock, Layers, GitBranch } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { ProjectCaseStudy, ProjectActionLink } from '../../types/dossier';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  architectureLabel: string;
  problemLabel: string;
  solutionLabel: string;
}

const STATUS_STYLES: Record<ProjectCaseStudy['status'], string> = {
  shipped: 'border-sky-200 bg-sky-50 text-sky-800',
  'live-mvp': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  building: 'border-amber-200 bg-amber-50 text-amber-800',
    blueprint: 'border-purple-200 bg-purple-50 text-purple-800',
};

export function ProjectCard({
  project,
  architectureLabel,
  problemLabel,
  solutionLabel,
}: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 sm:p-7">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-slate-400">{project.code}</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLES[project.status]}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.statusLabel}
          </span>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
          <p className="text-xs font-medium text-teal-700">{project.roleContext}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {problemLabel}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{project.problem}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {solutionLabel}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{project.solution}</p>
          </div>
        </div>

        {project.architectureFlow && (
          <ArchitectureDiagram
            label={architectureLabel}
            steps={project.architectureFlow}
          />
        )}

        <ul className="space-y-1.5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
              <GitBranch className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <ProjectLinkButton key={link.label} link={link} />
          ))}
        </div>
      </div>
    </article>
  );
}

function ArchitectureDiagram({ label, steps }: { label: string; steps: string[] }) {
  return (
    <div className="rounded-lg border border-dashed border-sky-200 bg-sky-50/40 p-3.5">
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-800">
        <Layers className="h-3.5 w-3.5" />
        <span>{label}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded border border-sky-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 shadow-2xs">
              {step}
            </span>
            {index < steps.length - 1 && <span className="text-xs font-bold text-sky-400">→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectLinkButton({ link }: { link: ProjectActionLink }) {
  if (link.type === 'architecture') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-500">
        <Lock className="h-3.5 w-3.5" />
        <span>{link.label}</span>
      </span>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      data-ph-capture-attribute-link-type={link.type}
      data-ph-capture-attribute-link-label={link.label}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-teal-400 hover:text-teal-700"
    >
      {link.type === "repo" ? (
        <GithubIcon className="h-3.5 w-3.5" />
      ) : (
        <ArrowUpRight className="h-3.5 w-3.5 text-teal-600" />
      )}
      <span>{link.label}</span>
    </a>
  );
}
