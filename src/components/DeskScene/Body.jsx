import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { MathUtils, Plane, Vector3 } from "three";

const MAX_SPEED = 26;
const front = new Vector3(0, 0, 1);

// A dynamic object that can be grabbed and tossed with a mouse, or tapped to hop.
export function Body({ position, rotation, draggable, resetSignal, collider, children, ...props }) {
  const body = useRef(null);
  const drag = useRef(null);
  const canvas = useThree((state) => state.gl.domElement);
  const plane = useMemo(() => new Plane(), []);
  const point = useMemo(() => new Vector3(), []);

  const reset = () => {
    const current = body.current;
    if (!current) return;
    current.setTranslation({ x: position[0], y: position[1], z: position[2] }, true);
    current.setRotation({ x: 0, y: Math.sin((rotation?.[1] || 0) / 2), z: 0, w: Math.cos((rotation?.[1] || 0) / 2) }, true);
    current.setLinvel({ x: 0, y: 0, z: 0 }, true);
    current.setAngvel({ x: 0, y: 0, z: 0 }, true);
  };
  useEffect(() => {
    if (resetSignal) reset();
  }, [resetSignal]);

  const release = () => {
    if (!drag.current) return;
    drag.current = null;
    canvas.style.cursor = "";
  };
  useEffect(() => {
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  useFrame((state) => {
    const current = body.current;
    if (!current) return;
    const at = current.translation();
    if (at.y < -3 || Math.abs(at.x) > 14 || Math.abs(at.z) > 11) {
      release();
      reset();
      return;
    }
    if (!drag.current) return;
    state.raycaster.setFromCamera(state.pointer, state.camera);
    if (!state.raycaster.ray.intersectPlane(plane, point)) return;
    // Steer by velocity so collisions stay physical and letting go throws the object.
    point.add(drag.current.offset);
    point.x = MathUtils.clamp(point.x, -7.4, 7.4);
    point.y = MathUtils.clamp(point.y, 0.4, 7);
    point.sub(at).multiplyScalar(14).clampLength(0, MAX_SPEED);
    current.setLinvel(point, true);
    current.setAngvel({ x: 0, y: 0, z: 0 }, true);
  });

  const grab = (event) => {
    event.stopPropagation();
    const current = body.current;
    if (!draggable) {
      const mass = current.mass();
      current.applyImpulse({ x: 0, y: mass * 11, z: 0 }, true);
      current.applyTorqueImpulse({ x: mass * 0.6, y: mass * 0.4, z: mass * -0.5 }, true);
      return;
    }
    const at = current.translation();
    // An upright plane: moving the mouse up lifts the object instead of pushing it away.
    plane.setFromNormalAndCoplanarPoint(front, event.point);
    drag.current = {
      offset: new Vector3(at.x - event.point.x, at.y - event.point.y, at.z - event.point.z),
    };
    canvas.style.cursor = "grabbing";
  };

  return (
    <RigidBody
      ref={body}
      position={position}
      rotation={rotation}
      colliders={false}
      ccd
      linearDamping={0.25}
      angularDamping={0.5}
      {...props}
    >
      <group
        onPointerDown={grab}
        onPointerOver={(event) => {
          event.stopPropagation();
          if (!drag.current) canvas.style.cursor = draggable ? "grab" : "pointer";
        }}
        onPointerOut={() => {
          if (!drag.current) canvas.style.cursor = "";
        }}
      >
        {children}
      </group>
      {collider}
    </RigidBody>
  );
}
