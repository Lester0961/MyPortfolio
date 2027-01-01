import { Certificate, GraduationCap } from "@phosphor-icons/react";

export function JourneyTimeline({
  experience,
  education,
  certification,
  onOpenCertificate,
}) {
  return (
    <section
      className="pf-journey"
      id="experience"
      aria-labelledby="journey-title"
    >
      <p className="pf-eyebrow" id="journey-title">
        Experience &amp; foundations
      </p>
      {experience.map((item) => (
        <div key={item.id} className="pf-journey-item">
          <span className="pf-journey-period">{item.period}</span>
          <div className="pf-journey-copy">
            <h3>{item.title}</h3>
            <p>{item.organization}</p>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
      <p className="pf-eyebrow pf-education-label">
        <GraduationCap aria-hidden="true" /> Education
      </p>
      {education.map((item) => (
        <div key={item.id} className="pf-journey-item">
          <span className="pf-journey-period">{item.period}</span>
          <div className="pf-journey-copy">
            <h3>{item.title}</h3>
            <p>{item.organization}</p>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
      <section
        className="pf-certificate-card"
        id="certifications"
        aria-labelledby="credential-title"
      >
        <Certificate aria-hidden="true" />
        <div>
          <h3 id="credential-title">{certification.title}</h3>
          <p>{certification.subtitle}</p>
          <p className="pf-meta">Valid until {certification.expires}</p>
          <button
            type="button"
            className="pf-text-link"
            onClick={(event) =>
              onOpenCertificate(certification, event.currentTarget)
            }
          >
            View certificate
          </button>
        </div>
      </section>
    </section>
  );
}
