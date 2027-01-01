import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { SCREEN } from "./layout";

export function DeskLighting({ dark, compact }) {
  const mapSize = compact ? 1024 : 2048;
  return (
    <>
      <hemisphereLight args={dark ? ["#8ea2c4", "#2a2018", 0.35] : ["#ffffff", "#b79c7c", 0.75]} />
      <directionalLight
        position={[7, 13, 8]}
        color={dark ? "#9db3e0" : "#fff1da"}
        intensity={dark ? 0.55 : 2.1}
        castShadow
        shadow-mapSize={[mapSize, mapSize]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-near={2}
        shadow-camera-far={36}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />
      {dark && <pointLight position={[0, SCREEN.y - 0.4, SCREEN.z + 1.6]} color="#bcd4ff" intensity={14} distance={9} />}
      {/* Studio reflections built in code, so no HDR file is downloaded. */}
      <Environment resolution={compact ? 64 : 128} frames={1} environmentIntensity={dark ? 0.3 : 0.65}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, 3]} scale={[10, 4, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.2} color="#dbe8cf" position={[-8, 3, 0]} scale={[4, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1} color="#ffe2bd" position={[8, 2, 2]} scale={[3, 5, 1]} target={[0, 0, 0]} />
      </Environment>
      {!compact && (
        <ContactShadows position={[0, 0.006, 0]} scale={[16, 8]} resolution={512} far={1.2} blur={1.8} opacity={0.4} />
      )}
      <ContactShadows position={[0, -5.42, 0]} scale={24} resolution={256} far={6} blur={2.8} opacity={dark ? 0.5 : 0.28} frames={1} />
    </>
  );
}
