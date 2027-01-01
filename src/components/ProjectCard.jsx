import { ArrowUpRight } from "@phosphor-icons/react";

export function ProjectCard({ project, onOpen }) {
  const image = project.image;
  return (
    <article className="pf-project">
      <div className="pf-project-select">
        <div className="pf-project-picture">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(max-width: 560px) calc(100vw - 48px), 540px"
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
          />
        </div>
        <div className="pf-project-body">
          <p className="pf-meta">{project.status}</p>
          <h3>{project.name}</h3>
          <p id={`project-summary-${project.id}`}>{project.description}</p>
          <button
            type="button"
            className="pf-text-link pf-stretched-action"
            aria-label={`Explore ${project.name} case study`}
            aria-describedby={`project-summary-${project.id}`}
            onClick={(event) => onOpen(project, event.currentTarget)}
          >
            Explore the project
            <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
