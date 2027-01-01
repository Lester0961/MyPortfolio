import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { useMotionPreference } from "../hooks/useMotionPreference";

export function PortraitScene({ profile }) {
  const [open, setOpen] = useState(false);
  const portrait = useRef(null);
  const reducedMotion = useMotionPreference();
  const image = profile.portrait;
  const reset = useCallback(() => {
    const element = portrait.current;
    element?.style.setProperty("--rx", "0deg");
    element?.style.setProperty("--ry", "0deg");
    element?.style.setProperty("--mx", "50%");
    element?.style.setProperty("--my", "30%");
  }, []);
  useEffect(() => {
    reset();
  }, [open, reducedMotion, reset]);
  const respond = (event) => {
    if (open || reducedMotion || !window.matchMedia("(pointer: fine)").matches)
      return;
    const element = portrait.current;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    element.style.setProperty("--rx", `${(0.5 - y) * 3.5}deg`);
    element.style.setProperty("--ry", `${(x - 0.5) * 3.5}deg`);
    element.style.setProperty("--mx", `${x * 100}%`);
    element.style.setProperty("--my", `${y * 100}%`);
  };
  return (
    <div className="pf-portrait-wrap">
      <div
        className={`pf-portrait${open ? " is-open" : ""}`}
        ref={portrait}
        onPointerMove={respond}
        onPointerLeave={reset}
      >
        <div className="pf-photo-view" hidden={open}>
          <div className="pf-portrait-light" aria-hidden="true" />
          <span className="pf-hello">Hello, I'm Lester</span>
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(max-width: 760px) 320px, 360px"
            width={image.width}
            height={image.height}
            alt={profile.name}
            fetchPriority="high"
          />
        </div>
        <div className="pf-photo-back" id="portrait-biography" hidden={!open}>
          <p className="pf-eyebrow">Behind the work</p>
          <h2>
            Learning through
            <br />
            <em>real projects.</em>
          </h2>
          <p>
            Independent web systems, volunteer frontend work with PLWM, and a
            recent PCPLAY internship.
          </p>
          <p>I enjoy connecting technical work with the people who use it.</p>
        </div>
        <button
          type="button"
          className="pf-portrait-toggle"
          aria-expanded={open}
          aria-controls="portrait-biography"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "Back to photo" : "Meet Lester"}
          {open ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
        </button>
      </div>
      <p className="pf-caption">Developer · Computer Science</p>
    </div>
  );
}
