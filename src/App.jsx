import { useCallback, useState } from "react";
import { profile } from "./content/profile";
import {
  featuredThesis,
  selectedProjects,
  supportingProjects,
  capabilities,
} from "./content/projects";
import { thesisGallery } from "./content/milestones";
import { experience, education, certification } from "./content/journey";
import { useTheme } from "./hooks/useTheme";
import { useMotionPreference } from "./hooks/useMotionPreference";
import { useSectionMotion } from "./hooks/useSectionMotion";
import { PortraitScene } from "./components/PortraitScene";
import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./components/Hero";
import { ThesisFeature } from "./components/ThesisFeature";
import { ProjectCard } from "./components/ProjectCard";
import { SupportingProjects } from "./components/SupportingProjects";
import { CapabilityExplorer } from "./components/CapabilityExplorer";
import { JourneyTimeline } from "./components/JourneyTimeline";
import { ContactSection } from "./components/ContactSection";
import { SiteFooter } from "./components/SiteFooter";
import { ExternalLink } from "./components/ExternalLink";
import { ProjectDetails } from "./components/ProjectDetails";
import { ImageDialog } from "./components/ImageDialog";
import { CredentialDialog } from "./components/CredentialDialog";

const allProjects = [
  featuredThesis,
  ...selectedProjects,
  ...supportingProjects,
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [dialog, setDialog] = useState(null);
  useSectionMotion(useMotionPreference());
  const closeDialog = useCallback(() => setDialog(null), []);
  const openProject = useCallback(
    (payload, trigger) => setDialog({ kind: "project", payload, trigger }),
    [],
  );
  const openImage = useCallback(
    (payload, trigger) => setDialog({ kind: "image", payload, trigger }),
    [],
  );
  const openCertificate = useCallback(
    (payload, trigger) => setDialog({ kind: "certificate", payload, trigger }),
    [],
  );
  return (
    <div className="pf-portfolio">
      <div className="pf-screen">
        <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
        <main id="main-content" tabIndex={-1}>
          <Hero profile={profile} theme={theme} />
          <section
            className="pf-work"
            id="projects"
            aria-labelledby="work-title"
          >
            <div className="pf-section-top">
              <div>
                <p className="pf-eyebrow">Selected work</p>
                <h2 id="work-title">A system, and a chapter of my journey.</h2>
              </div>
              <ExternalLink href="https://github.com/Lester0961">
                GitHub
              </ExternalLink>
            </div>
            <ThesisFeature
              project={featuredThesis}
              gallery={thesisGallery}
              onOpenProject={openProject}
              onOpenImage={openImage}
            />
            <div className="pf-other-heading">
              <p className="pf-eyebrow">Other selected work</p>
              <p>Different problems. The same curiosity.</p>
            </div>
            <div className="pf-projects">
              {selectedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                />
              ))}
            </div>
            <SupportingProjects
              projects={supportingProjects}
              onOpen={openProject}
            />
          </section>
          <section
            className="pf-personal"
            id="about-story"
            aria-label="About Lester and his journey"
          >
            <div>
              <PortraitScene profile={profile} />
              <p className="pf-eyebrow">How I work</p>
              <h2>
                Connecting the pieces.
                <br />
                <em>Keeping people in mind.</em>
              </h2>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <CapabilityExplorer
                groups={capabilities}
                projects={allProjects}
                onOpen={openProject}
              />
            </div>
            <JourneyTimeline
              experience={experience}
              education={education}
              certification={certification}
              onOpenCertificate={openCertificate}
            />
          </section>
          <ContactSection profile={profile} />
        </main>
        <SiteFooter profile={profile} />
      </div>
      {dialog?.kind === "project" && (
        <ProjectDetails
          project={dialog.payload}
          trigger={dialog.trigger}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === "image" && (
        <ImageDialog
          item={dialog.payload}
          trigger={dialog.trigger}
          onClose={closeDialog}
        />
      )}
      {dialog?.kind === "certificate" && (
        <CredentialDialog
          credential={dialog.payload}
          trigger={dialog.trigger}
          onClose={closeDialog}
        />
      )}
    </div>
  );
}
