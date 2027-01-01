import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

export function CapabilityExplorer({ groups, projects, onOpen }) {
  const [activeId, setActiveId] = useState(groups[0].id);
  const active = groups.find((group) => group.id === activeId) || groups[0];
  const examples = active.projectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);
  return (
    <section id="skills" aria-label="Explore my capabilities">
      <div
        className="pf-capabilities"
        role="group"
        aria-label="Capability groups"
      >
        {groups.map((group) => (
          <button
            type="button"
            key={group.id}
            aria-pressed={activeId === group.id}
            aria-controls="capability-details"
            onClick={() => setActiveId(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>
      <div id="capability-details" aria-live="polite">
        <p className="pf-capability-description">{active.summary}</p>
        <p className="pf-meta">{active.tools.join(" · ")}</p>
        <div
          className="pf-more-work"
          aria-label="Projects using this capability"
        >
          {examples.map((project) => (
            <button
              type="button"
              className="pf-text-link"
              key={project.id}
              onClick={(event) => onOpen(project, event.currentTarget)}
            >
              {project.name}
              <ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
