import { useRef } from "react";
import { ArrowDownRight, MapPin } from "@phosphor-icons/react";
import { resumeUrl } from "../content/links";
import { DeskStage } from "./DeskStage";
import { ExternalLink } from "./ExternalLink";

export function Hero({ profile, theme }) {
  const section = useRef(null);
  return (
    <section className="pf-hero" id="about" ref={section} aria-labelledby="intro-title">
      <div>
        <p className="pf-eyebrow">{profile.name}</p>
        <h1 id="intro-title">
          Useful systems.
          <br />
          <em>Built with care.</em>
        </h1>
        <p className="pf-lead">
          I'm {profile.shortName}, a {profile.role.toLowerCase()}.{" "}
          {profile.description}
        </p>
        <div className="pf-actions">
          <a className="pf-primary" href="#projects">
            Explore my work <ArrowDownRight aria-hidden="true" />
          </a>
          <ExternalLink href={resumeUrl}>Resume (PDF)</ExternalLink>
        </div>
        <p className="pf-location">
          <MapPin aria-hidden="true" />
          {profile.location}
          <span aria-hidden="true">·</span>
          <span>{profile.graduation}</span>
        </p>
      </div>
      <DeskStage theme={theme} scrollRef={section} />
    </section>
  );
}
