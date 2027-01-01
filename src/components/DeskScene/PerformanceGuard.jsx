import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const WARMUP = 3;
const WINDOW = 3;
const MINIMUM_FPS = 24;

// Keeps small devices cheap, and hands over to the still image if frames stay slow.
export function PerformanceGuard({ compact, onSlow }) {
  const stats = useRef({ age: 0, time: 0, frames: 0, count: 0 });
  useFrame(({ gl }, delta) => {
    const current = stats.current;
    current.count += 1;
    if (compact) {
      // Shadows at half rate.
      gl.shadowMap.autoUpdate = false;
      gl.shadowMap.needsUpdate = current.count % 2 === 0 || current.age < WARMUP;
    }
    // A long gap means the loop was paused, not that the device is slow.
    if (delta > 0.5) return;
    current.age += delta;
    if (current.age < WARMUP) return;
    current.time += delta;
    current.frames += 1;
    if (current.time < WINDOW) return;
    if (current.frames / current.time < MINIMUM_FPS) onSlow();
    current.time = 0;
    current.frames = 0;
  });
  return null;
}
