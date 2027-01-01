import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const targets =
  ".pf-section-top, .pf-thesis-feature, .pf-other-heading, .pf-project, .pf-supporting-card, .pf-journey-item, .pf-certificate-card";

export function useSectionMotion(reducedMotion) {
  useEffect(() => {
    if (reducedMotion) return;
    const context = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: 32 });
      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform",
          }),
      });
    });
    return () => context.revert();
  }, [reducedMotion]);
}
