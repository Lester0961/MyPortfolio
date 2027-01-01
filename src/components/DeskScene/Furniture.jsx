import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { CuboidCollider, CylinderCollider, RigidBody } from "@react-three/rapier";
import { DoubleSide, Quaternion, Vector3 } from "three";
import { DESK, LAMP } from "./layout";
import { woodTexture } from "./textures";

export function Desk() {
  const wood = useMemo(woodTexture, []);
  const legX = DESK.width / 2 - 0.6;
  const legZ = DESK.depth / 2 - 0.6;
  return (
    <RigidBody type="fixed" colliders={false} friction={0.9}>
      <CuboidCollider
        args={[DESK.width / 2, DESK.thickness / 2, DESK.depth / 2]}
        position={[0, -DESK.thickness / 2, 0]}
      />
      <RoundedBox
        args={[DESK.width, DESK.thickness, DESK.depth]}
        radius={0.1}
        position={[0, -DESK.thickness / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial map={wood} roughness={0.48} clearcoat={0.35} clearcoatRoughness={0.4} />
      </RoundedBox>
      {[-legX, legX].flatMap((x) =>
        [-legZ, legZ].map((z) => (
          <RoundedBox key={`${x}${z}`} args={[0.42, 5, 0.42]} radius={0.08} position={[x, -2.9, z]} castShadow>
            <meshStandardMaterial color="#28302b" metalness={0.7} roughness={0.38} />
          </RoundedBox>
        )),
      )}
    </RigidBody>
  );
}

function Rod({ from, to }) {
  const { position, quaternion, length } = useMemo(() => {
    const start = new Vector3(...from);
    const direction = new Vector3(...to).sub(start);
    return {
      length: direction.length(),
      position: start.addScaledVector(direction, 0.5).toArray(),
      quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()),
    };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[0.08, 0.08, length, 16]} />
      <meshStandardMaterial color="#344b36" metalness={0.75} roughness={0.3} />
    </mesh>
  );
}

const base = [0, 0.2, 0];
const elbow = [-0.35, 2.7, 0];
const head = [1.25, 4.3, 0.5];

export function Lamp({ dark }) {
  return (
    <RigidBody type="fixed" colliders={false} position={[LAMP.x, 0, LAMP.z]}>
      <CylinderCollider args={[0.12, 0.8]} position={[0, 0.12, 0]} />
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.82, 0.22, 40]} />
        <meshStandardMaterial color="#344b36" metalness={0.75} roughness={0.3} />
      </mesh>
      <Rod from={base} to={elbow} />
      <Rod from={elbow} to={head} />
      <mesh position={elbow}>
        <sphereGeometry args={[0.15, 20, 20]} />
        <meshStandardMaterial color="#c9a75a" metalness={0.9} roughness={0.25} />
      </mesh>
      <group position={head} rotation={[-0.25, 0, 0.55]}>
        <mesh castShadow>
          <coneGeometry args={[0.72, 0.85, 40, 1, true]} />
          <meshStandardMaterial color="#344b36" metalness={0.6} roughness={0.3} side={DoubleSide} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshStandardMaterial color="#fff3d6" emissive="#ffc46b" emissiveIntensity={dark ? 3.2 : 0.35} />
        </mesh>
        {dark && <pointLight position={[0, -0.7, 0]} color="#ffbd6b" intensity={55} distance={14} decay={2} />}
      </group>
    </RigidBody>
  );
}
