import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathUtils, Vector3 } from "three";
import { SCREEN } from "./layout";

gsap.registerPlugin(ScrollTrigger);

const overviewTarget = new Vector3(0, 0.7, 0);
const overviewDirection = new Vector3(0, 0.46, 1).normalize();
const screenTarget = new Vector3(0, SCREEN.y + 1, SCREEN.z);
const screenDirection = new Vector3(0, 0.08, 1).normalize();

// Scrolling past the hero moves the camera from the whole desk towards the monitor.
export function CameraRig({ scrollElement }) {
  const progress = useRef(0);
  const smooth = useMemo(() => ({ position: new Vector3(), target: overviewTarget.clone() }), []);
  const scratch = useMemo(() => ({ far: new Vector3(), near: new Vector3(), look: new Vector3() }), []);
  const started = useRef(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: scrollElement,
      start: "top 88px",
      end: "+=320",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    progress.current = trigger.progress;
    return () => trigger.kill();
  }, [scrollElement]);

  useFrame(({ camera, size, pointer }, delta) => {
    const step = Math.min(delta, 0.05);
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const aspect = size.width / size.height;
    // Back away on narrow screens so the subject still fits.
    const fit = (halfWidth, minimum) => Math.max(minimum, halfWidth / (tan * aspect));
    const eased = MathUtils.smoothstep(progress.current, 0, 1);

    scratch.far.copy(overviewTarget).addScaledVector(overviewDirection, fit(8.6, 20));
    scratch.near.copy(screenTarget).addScaledVector(screenDirection, fit(5, 11));
    scratch.far.lerp(scratch.near, eased);
    scratch.far.x += pointer.x * 1.4 * (1 - eased);
    scratch.far.y += pointer.y * 0.8 * (1 - eased);
    scratch.look.copy(overviewTarget).lerp(screenTarget, eased);

    if (!started.current) {
      smooth.position.copy(scratch.far);
      started.current = true;
    }
    const amount = 1 - Math.exp(-5 * step);
    smooth.position.lerp(scratch.far, amount);
    smooth.target.lerp(scratch.look, amount);
    camera.position.copy(smooth.position);
    camera.lookAt(smooth.target);
  });
  return null;
}
