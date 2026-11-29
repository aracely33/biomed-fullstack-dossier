import {ProjectCard} from "../ui/ProjectCard"
import type { CaseStudiesSectionData } from "../../types/dossier"

interface CaseStudiesProps {
  data: CaseStudiesSectionData
}

export const CaseStudies = ({ data }: CaseStudiesProps) => {
  return (
  <section id="case-study-fhir" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
            {data.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {data.heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{data.intro}</p>
        </div>

        <div className="mt-10 space-y-6">
          {data.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              architectureLabel={data.architectureLabel}
              problemLabel={data.problemLabel}
              solutionLabel={data.solutionLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}