import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { CuboidCollider, CylinderCollider } from "@react-three/rapier";
import { Color, DoubleSide, Object3D } from "three";
import { Body } from "./Body";
import { steamFragment, steamVertex } from "./shaders/steam";
import { thesisTexture } from "./textures";

function Steam({ dark }) {
  const material = useRef(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uColor: { value: new Color() } }), []);
  useFrame((_, delta) => {
    material.current.uniforms.uTime.value += delta;
    material.current.uniforms.uColor.value.set(dark ? "#dfe6da" : "#8d948a");
  });
  return (
    <mesh position={[0, 1.35, 0]} raycast={() => null}>
      <planeGeometry args={[0.9, 1.7, 1, 16]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={steamVertex}
        fragmentShader={steamFragment}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function Mug({ dark, ...props }) {
  return (
    <Body {...props} collider={<CylinderCollider args={[0.52, 0.46]} density={2} />}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.43, 1.04, 40, 1, true]} />
        <meshPhysicalMaterial color="#50674c" roughness={0.22} clearcoat={0.8} side={DoubleSide} />
      </mesh>
      <mesh position={[0, -0.48, 0]} receiveShadow>
        <cylinderGeometry args={[0.43, 0.43, 0.08, 40]} />
        <meshStandardMaterial color="#3d523b" />
      </mesh>
      <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 40]} />
        <meshStandardMaterial color="#3a2114" roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.455, 0.025, 10, 40]} />
        <meshPhysicalMaterial color="#f4f1e8" roughness={0.2} clearcoat={0.8} />
      </mesh>
      <mesh position={[0.46, 0, 0]} castShadow>
        <torusGeometry args={[0.28, 0.08, 14, 28, Math.PI * 1.2]} />
        <meshPhysicalMaterial color="#50674c" roughness={0.22} clearcoat={0.8} />
      </mesh>
      <Steam dark={dark} />
    </Body>
  );
}

const KEY_COLUMNS = 13;
const KEY_ROWS = 5;

function Keys() {
  const keys = useRef(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    for (let row = 0; row < KEY_ROWS; row += 1)
      for (let column = 0; column < KEY_COLUMNS; column += 1) {
        dummy.position.set((column - (KEY_COLUMNS - 1) / 2) * 0.32, 0.17, (row - (KEY_ROWS - 1) / 2) * 0.29);
        dummy.updateMatrix();
        keys.current.setMatrixAt(row * KEY_COLUMNS + column, dummy.matrix);
      }
    keys.current.instanceMatrix.needsUpdate = true;
    keys.current.computeBoundingSphere();
  }, []);
  return (
    <instancedMesh ref={keys} args={[null, null, KEY_COLUMNS * KEY_ROWS]} castShadow receiveShadow>
      <boxGeometry args={[0.27, 0.12, 0.24]} />
      <meshStandardMaterial color="#f1efe6" roughness={0.55} />
    </instancedMesh>
  );
}

function Keyboard(props) {
  return (
    <Body {...props} collider={<CuboidCollider args={[2.2, 0.17, 0.85]} density={1.5} />}>
      <RoundedBox args={[4.4, 0.24, 1.7]} radius={0.08} position={[0, -0.04, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#b9bdb2" metalness={0.65} roughness={0.35} />
      </RoundedBox>
      <Keys />
    </Body>
  );
}

function Mouse(props) {
  return (
    <Body {...props} collider={<CuboidCollider args={[0.34, 0.18, 0.55]} density={1.2} />}>
      <mesh scale={[0.36, 0.3, 0.58]} position={[0, -0.16, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#eceae1" roughness={0.3} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0.13, -0.24]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.09, 20]} />
        <meshStandardMaterial color="#344b36" />
      </mesh>
    </Body>
  );
}

function Book({ size, cover, coverMap, ...props }) {
  const [width, height, depth] = size;
  return (
    <Body {...props} collider={<CuboidCollider args={[width / 2, height / 2, depth / 2]} density={0.9} />}>
      <RoundedBox args={[width - 0.08, height - 0.12, depth - 0.08]} radius={0.02} position={[0.02, 0, 0]} castShadow>
        <meshStandardMaterial color="#f3eee0" roughness={0.9} />
      </RoundedBox>
      {[1, -1].map((side) => (
        <RoundedBox key={side} args={[width, 0.07, depth]} radius={0.025} position={[0, side * (height / 2 - 0.035), 0]} castShadow receiveShadow>
          <meshStandardMaterial color={cover} roughness={0.6} />
        </RoundedBox>
      ))}
      <mesh position={[-width / 2 + 0.05, 0, 0]} castShadow>
        <boxGeometry args={[0.1, height, depth]} />
        <meshStandardMaterial color={cover} roughness={0.6} />
      </mesh>
      {coverMap && (
        <mesh position={[0, height / 2 + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[width - 0.14, depth - 0.14]} />
          <meshStandardMaterial map={coverMap} roughness={0.5} metalness={0.15} />
        </mesh>
      )}
    </Body>
  );
}

const LEAF_COUNT = 22;

// One instanced draw for the whole plant.
function Leaves() {
  const leaves = useRef(null);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    const color = new Color();
    for (let index = 0; index < LEAF_COUNT; index += 1) {
      const angle = index * 2.4;
      const ring = 0.2 + (index % 5) * 0.11;
      dummy.position.set(Math.cos(angle) * ring, 0.75 + (index % 7) * 0.16, Math.sin(angle) * ring);
      dummy.rotation.set(Math.sin(angle) * 0.7, angle, Math.cos(angle) * 0.7);
      dummy.scale.set(0.24, 0.05, 0.44);
      dummy.updateMatrix();
      leaves.current.setMatrixAt(index, dummy.matrix);
      leaves.current.setColorAt(index, color.set(["#4e7a45", "#65935a", "#3f6638"][index % 3]));
    }
    leaves.current.computeBoundingSphere();
  }, []);
  return (
    <instancedMesh ref={leaves} args={[null, null, LEAF_COUNT]} castShadow>
      <sphereGeometry args={[1, 14, 10]} />
      <meshStandardMaterial roughness={0.6} />
    </instancedMesh>
  );
}

function Plant(props) {
  return (
    <Body {...props} collider={<CylinderCollider args={[0.5, 0.62]} density={2.4} />}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.65, 0.48, 1, 32]} />
        <meshStandardMaterial color="#c9785a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.505, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.58, 32]} />
        <meshStandardMaterial color="#3c2b1e" roughness={1} />
      </mesh>
      <Leaves />
    </Body>
  );
}

function Pen(props) {
  return (
    <Body {...props} collider={<CuboidCollider args={[0.85, 0.08, 0.08]} density={2} />}>
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1.5, 18]} />
          <meshStandardMaterial color="#17233f" metalness={0.5} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.86, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.08, 0.22, 18]} />
          <meshStandardMaterial color="#c9a75a" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
    </Body>
  );
}

function Block(props) {
  return (
    <Body {...props} collider={<CuboidCollider args={[0.34, 0.34, 0.34]} />} restitution={0.35}>
      <RoundedBox args={[0.68, 0.68, 0.68]} radius={0.1} castShadow receiveShadow>
        <meshPhysicalMaterial color="#c1d4ad" roughness={0.18} clearcoat={1} />
      </RoundedBox>
    </Body>
  );
}

// Start positions sit a little above the desk so everything drops and settles.
export function DeskObjects({ dark, compact, draggable, resetSignal }) {
  const cover = useMemo(thesisTexture, []);
  const shared = { draggable, resetSignal };
  return (
    <>
      <Keyboard {...shared} position={[-0.2, 1.4, 1.5]} />
      <Mouse {...shared} position={[3.2, 1.9, 1.7]} rotation={[0, -0.15, 0]} />
      <Mug {...shared} dark={dark} position={[4.4, 2.2, 0.2]} rotation={[0, -0.6, 0]} />
      <Book {...shared} size={[2.7, 0.5, 2]} cover="#50674c" position={[-4.9, 0.9, 0.9]} rotation={[0, 0.12, 0]} />
      <Book {...shared} size={[2.5, 0.42, 1.8]} cover="#c9785a" position={[-4.85, 2, 0.9]} rotation={[0, -0.14, 0]} />
      <Book {...shared} size={[2.4, 0.36, 1.7]} cover="#17233f" coverMap={cover} position={[-4.9, 3.1, 0.9]} rotation={[0, 0.2, 0]} />
      <Plant {...shared} position={[6.3, 1.4, -1.8]} />
      {!compact && (
        <>
          <Pen {...shared} position={[2.4, 2.6, 3]} rotation={[0, 0.35, 0]} />
          <Block {...shared} position={[5.9, 3.2, 2]} rotation={[0, 0.6, 0]} />
        </>
      )}
    </>
  );
}
