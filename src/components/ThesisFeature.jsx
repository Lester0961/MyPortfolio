import { ArrowRight } from "@phosphor-icons/react";
import { ExternalLink } from "./ExternalLink";
import { MilestoneGallery } from "./MilestoneGallery";

export function ThesisFeature({
  project,
  gallery,
  onOpenProject,
  onOpenImage,
}) {
  return (
    <article className="pf-thesis-feature" aria-labelledby="thesis-title">
      <MilestoneGallery items={gallery} onOpenImage={onOpenImage} />
      <div className="pf-thesis-copy">
        <p className="pf-eyebrow">Flagship BSCS thesis · Regis Marie College</p>
        <h2 id="thesis-title">
          SISP &amp; ARIA
          <br />
          <em>
            Student services,
            <br />
            with guidance built in.
          </em>
        </h2>
        <p>
          A student information and services portal with a hybrid NLP- and
          semantic-based academic advisory chat system.
        </p>
        <p className="pf-meta">{project.stack.join(" · ")}</p>
        <div className="pf-actions">
          <ExternalLink href={project.liveUrl}>Visit portal</ExternalLink>
          <ExternalLink href={project.githubUrl}>Source</ExternalLink>
        </div>
        <div className="pf-thesis-story">
          <button
            type="button"
            className="pf-text-link"
            onClick={(event) => onOpenProject(project, event.currentTarget)}
          >
            Explore the thesis story <ArrowRight aria-hidden="true" />
          </button>
          <p className="pf-meta">
            A shared thesis, a connected system, and our final-year bookbind
            submission.
          </p>
        </div>
      </div>
    </article>
  );
}
