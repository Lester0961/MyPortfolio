import { useRef, useState } from "react";
import { Check, Copy, EnvelopeSimple } from "@phosphor-icons/react";
import { professionalLinks, resumeUrl } from "../content/links";
import { ExternalLink } from "./ExternalLink";

export function ContactSection({ profile }) {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const emailRef = useRef(null);
  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setStatus("Email copied.");
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopied(false);
      setStatus(
        "Email selected. Use your copy command, or open an email draft.",
      );
    }
  };
  return (
    <section className="pf-footer" id="contact" aria-labelledby="contact-title">
      <div>
        <p className="pf-eyebrow">Have something in mind?</p>
        <h2 id="contact-title">Let's make it useful.</h2>
        <a className="pf-email" href={`mailto:${profile.email}`}>
          <span ref={emailRef}>{profile.email}</span>
        </a>
        <div className="pf-actions">
          <a className="pf-text-link" href={`mailto:${profile.email}`}>
            Write an email <EnvelopeSimple aria-hidden="true" />
          </a>
          <ExternalLink href={resumeUrl}>Resume (PDF)</ExternalLink>
        </div>
      </div>
      <div className="pf-contact-actions">
        <button type="button" className="pf-copy" onClick={copyEmail}>
          {copied ? "Copied" : "Copy email"}
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </button>
        <div>
          {professionalLinks.map((link) => (
            <ExternalLink key={link.id} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
        <p className="pf-copy-status" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
