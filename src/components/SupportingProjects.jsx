import {
  ArrowUpRight,
  Buildings,
  GraduationCap,
  MusicNote,
  Storefront,
} from "@phosphor-icons/react";
const icons = {
  plwm: Buildings,
  crunchify: Storefront,
  rmc: GraduationCap,
  aurahub: MusicNote,
};

export function SupportingProjects({ projects, onOpen }) {
  return (
    <section
      className="pf-supporting-projects"
      aria-labelledby="supporting-work-title"
    >
      <p className="pf-eyebrow" id="supporting-work-title">
        More work, different contexts
      </p>
      <div>
        {projects.map((project) => {
          const Icon = icons[project.id];
          return (
            <article key={project.id} className="pf-supporting-card">
              <span className="pf-supporting-icon">
                <Icon aria-hidden="true" />
              </span>
              <div className="pf-supporting-copy">
                <p className="pf-meta">{project.status}</p>
                <h3>{project.name}</h3>
                <p id={`supporting-summary-${project.id}`}>
                  {project.description}
                </p>
                <button
                  type="button"
                  className="pf-text-link pf-stretched-action"
                  aria-label={`Explore ${project.name} case study`}
                  aria-describedby={`supporting-summary-${project.id}`}
                  onClick={(event) => onOpen(project, event.currentTarget)}
                >
                  Explore the project
                  <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
