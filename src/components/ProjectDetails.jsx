import { DialogShell } from "./DialogShell";
import { ExternalLink } from "./ExternalLink";

export function ProjectDetails({ project, trigger, onClose }) {
  const image = project.image;
  return (
    <DialogShell
      title={project.name}
      subtitle={project.status}
      className="pf-project-dialog"
      trigger={trigger}
      onClose={onClose}
    >
      {image && (
        <img
          className="pf-project-dialog-image"
          src={image.fullSrc || image.src}
          width={image.fullWidth || image.width}
          height={image.fullHeight || image.height}
          alt={image.alt}
        />
      )}
      {project.fullTitle && (
        <p className="pf-dialog-caption">{project.fullTitle}</p>
      )}
      <div className="pf-project-detail-grid">
        <section>
          <p className="pf-eyebrow">The context</p>
          <p>{project.context}</p>
        </section>
        <section>
          <p className="pf-eyebrow">My contribution</p>
          <h3>{project.role}</h3>
          <p>{project.contribution}</p>
        </section>
        <section>
          <p className="pf-eyebrow">The decisions</p>
          {project.decisions.map((decision) => (
            <div key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.text}</p>
            </div>
          ))}
        </section>
        <section>
          <p className="pf-eyebrow">Where it led</p>
          <p>{project.outcome}</p>
        </section>
        {project.collaborators.length > 0 && (
          <section>
            <p className="pf-eyebrow">
              {project.id === "sisp"
                ? "Thesis co-authors"
                : "Project collaborator"}
            </p>
            <ul>
              {project.collaborators.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <div className="pf-dialog-stack" aria-label="Technology stack">
        {project.stack.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
      <div className="pf-dialog-actions">
        {project.liveUrl && (
          <ExternalLink href={project.liveUrl}>Visit project</ExternalLink>
        )}
        {project.githubUrl && (
          <ExternalLink href={project.githubUrl}>View source</ExternalLink>
        )}
      </div>
    </DialogShell>
  );
}
