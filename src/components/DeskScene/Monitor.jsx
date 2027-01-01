import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { SRGBColorSpace } from "three";
import { media } from "../../content/media";
import { screenFragment, screenVertex } from "./shaders/screen";
import { SCREEN } from "./layout";

const captures = [media.sisp.fullSrc, media.srs.fullSrc, media.vertica.fullSrc];
const HOLD = 4.5;
const WIPE = 1.1;

export function Monitor({ dark }) {
  const textures = useTexture(captures);
  const material = useRef(null);
  const clock = useRef(0);
  const index = useRef(0);
  const uniforms = useMemo(
    () => ({
      uFrom: { value: textures[0] },
      uTo: { value: textures[1] },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uBrightness: { value: 1 },
    }),
    [textures],
  );
  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
    });
  }, [textures]);

  useFrame((_, delta) => {
    const values = material.current.uniforms;
    clock.current += Math.min(delta, 0.1);
    values.uTime.value += delta;
    values.uBrightness.value = dark ? 0.92 : 1;
    values.uProgress.value = Math.max(0, (clock.current - HOLD) / WIPE);
    if (clock.current >= HOLD + WIPE) {
      clock.current = 0;
      index.current = (index.current + 1) % textures.length;
      values.uFrom.value = textures[index.current];
      values.uTo.value = textures[(index.current + 1) % textures.length];
      values.uProgress.value = 0;
    }
  });

  const showNext = (event) => {
    event.stopPropagation();
    clock.current = Math.max(clock.current, HOLD);
  };

  return (
    <RigidBody type="fixed" colliders={false}>
      <CuboidCollider
        args={[SCREEN.width / 2 + 0.15, SCREEN.height / 2 + 0.15, 0.15]}
        position={[0, SCREEN.y, SCREEN.z]}
      />
      <CuboidCollider args={[1.5, 0.08, 0.9]} position={[0, 0.08, SCREEN.z - 0.2]} />
      <group position={[0, SCREEN.y, SCREEN.z]}>
        <RoundedBox
          args={[SCREEN.width + 0.24, SCREEN.height + 0.24, 0.22]}
          radius={0.07}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#1c201e" metalness={0.55} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0, 0.116]} onClick={showNext}>
          <planeGeometry args={[SCREEN.width, SCREEN.height]} />
          <shaderMaterial
            ref={material}
            uniforms={uniforms}
            vertexShader={screenVertex}
            fragmentShader={screenFragment}
          />
        </mesh>
      </group>
      <RoundedBox args={[0.5, 2.2, 0.2]} radius={0.08} position={[0, 1.2, SCREEN.z - 0.28]} castShadow>
        <meshStandardMaterial color="#aeb2ac" metalness={0.9} roughness={0.28} />
      </RoundedBox>
      <RoundedBox args={[3, 0.14, 1.8]} radius={0.06} position={[0, 0.08, SCREEN.z - 0.2]} castShadow receiveShadow>
        <meshStandardMaterial color="#aeb2ac" metalness={0.9} roughness={0.28} />
      </RoundedBox>
    </RigidBody>
  );
}
