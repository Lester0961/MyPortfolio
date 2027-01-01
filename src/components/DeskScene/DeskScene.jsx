import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { CameraRig } from "./CameraRig";
import { DeskLighting } from "./DeskLighting";
import { DeskObjects } from "./DeskObjects";
import { Desk, Lamp } from "./Furniture";
import { Monitor } from "./Monitor";
import { PerformanceGuard } from "./PerformanceGuard";
import { GRAVITY } from "./layout";

function Ready({ onReady }) {
  return <group ref={(group) => group && onReady()} />;
}

export default function DeskScene({ dark, quality, active, resetSignal, scrollElement, onReady, onSlow }) {
  const { compact, draggable } = quality;
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, compact ? 1.4 : 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 32, near: 0.5, far: 120, position: [0, 12, 24] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <DeskLighting dark={dark} compact={compact} />
        <Physics gravity={[0, GRAVITY, 0]} timeStep={1 / 60} paused={!active} interpolate>
          <Desk />
          <Monitor dark={dark} />
          <Lamp dark={dark} />
          <DeskObjects dark={dark} compact={compact} draggable={draggable} resetSignal={resetSignal} />
        </Physics>
        <CameraRig scrollElement={scrollElement} />
        <PerformanceGuard compact={compact} onSlow={onSlow} />
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
