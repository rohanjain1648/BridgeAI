"use client";

/**
 * Real-time 3D hero for Bridge AI (React Three Fiber).
 *
 * Visualizes the product metaphor: two "minds" (teal = neurodivergent,
 * sky = neurotypical) gently breathing, with glowing message particles
 * flowing across an arc between them in both directions — communication,
 * bridged. Calm and slow by design (sensory-friendly audience).
 *
 * Loaded only on the client via next/dynamic (ssr:false), so three.js stays
 * out of the main bundle. No network assets, so it works fully offline.
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/** Tracks the `.dark` class on <html> so the scene recolors with the theme. */
function useIsDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const sync = () => setDark(el.classList.contains("dark"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

function MindOrb({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh position={position}>
        <sphereGeometry args={[0.95, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.45}
          roughness={0.25}
          metalness={0.15}
          distort={0.32}
          speed={1.4}
        />
      </mesh>
    </Float>
  );
}

/** A faint translucent tube tracing the communication arc. */
function BridgeArc({ curve, color }: { curve: THREE.Curve<THREE.Vector3>; color: string }) {
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.018, 8, false), [curve]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0.35} />
    </mesh>
  );
}

/** Glowing particles travelling along a curve — "messages" crossing the bridge. */
function MessageStream({
  curve,
  color,
  count,
  dir = 1,
  speed = 0.12,
}: {
  curve: THREE.Curve<THREE.Vector3>;
  color: string;
  count: number;
  dir?: 1 | -1;
  speed?: number;
}) {
  const refs = useRef<THREE.Mesh[]>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const offset = i / count;
      const p = (((t * speed * dir + offset) % 1) + 1) % 1;
      curve.getPoint(p, mesh.position as unknown as THREE.Vector3);
      const s = 0.05 + 0.06 * Math.sin(p * Math.PI); // largest mid-arc
      mesh.scale.setScalar(s);
    }
  });
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null);

  const left: [number, number, number] = [-2.4, -0.1, 0];
  const right: [number, number, number] = [2.4, -0.1, 0];

  const arcOver = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...left),
        new THREE.Vector3(0, 1.7, 0.4),
        new THREE.Vector3(...right),
      ),
    [],
  );
  const arcUnder = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...right),
        new THREE.Vector3(0, -1.5, -0.4),
        new THREE.Vector3(...left),
      ),
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    // Subtle pointer parallax + a very slow drift.
    const targetY = state.pointer.x * 0.35 + state.clock.elapsedTime * 0.03;
    const targetX = -state.pointer.y * 0.22;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
  });

  return (
    <group ref={group}>
      <MindOrb position={left} color="#14b8a6" />
      <MindOrb position={right} color="#38bdf8" />

      <BridgeArc curve={arcOver} color={dark ? "#5eead4" : "#0d9488"} />
      <BridgeArc curve={arcUnder} color={dark ? "#7dd3fc" : "#0284c7"} />

      <MessageStream curve={arcOver} color="#2dd4bf" count={10} dir={1} />
      <MessageStream curve={arcUnder} color="#38bdf8" count={8} dir={1} speed={0.1} />

      <Sparkles
        count={70}
        scale={[11, 7, 5]}
        size={2.2}
        speed={0.25}
        opacity={dark ? 0.7 : 0.5}
        color={dark ? "#7dd3fc" : "#0ea5e9"}
      />
    </group>
  );
}

export default function BridgeScene() {
  const dark = useIsDark();
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={dark ? 0.55 : 0.9} />
      <pointLight position={[-4, 3, 5]} intensity={dark ? 80 : 60} color="#2dd4bf" />
      <pointLight position={[4, -2, 4]} intensity={dark ? 70 : 50} color="#38bdf8" />
      <Suspense fallback={null}>
        <Scene dark={dark} />
      </Suspense>
    </Canvas>
  );
}
