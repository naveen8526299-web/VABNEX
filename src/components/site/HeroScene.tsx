import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function shapeFrom(points: [number, number][]) {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}
// Same geometry as the 2D mark (viewBox 64), centred and flipped to Y-up.
const toWorld = (p: [number, number][]) =>
  p.map(([x, y]) => [(x - 32) / 10, (32 - y) / 10] as [number, number]);
const V = toWorld([
  [6, 10],
  [17, 10],
  [32, 42],
  [47, 10],
  [58, 10],
  [37, 56],
  [27, 56],
]);
const X = toWorld([
  [44, 4],
  [53, 4],
  [21, 44],
  [12, 44],
]);

const EXTRUDE_OPTIONS = {
  depth: 0.6,
  bevelEnabled: true,
  bevelThickness: 0.08,
  bevelSize: 0.06,
  bevelSegments: 3,
} as const;

function Emblem() {
  const g = useRef<THREE.Group>(null);
  const vGeo = useMemo(() => new THREE.ExtrudeGeometry(shapeFrom(V), EXTRUDE_OPTIONS).center(), []);
  const xGeo = useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(shapeFrom(X), { ...EXTRUDE_OPTIONS, depth: 0.3 });
    geo.translate(0, 0, 0.25);
    return geo;
  }, []);
  useFrame((state, dt) => {
    if (!g.current) return;
    g.current.rotation.y += dt * 0.25;
    state.camera.position.x += (state.pointer.x * 1.5 - state.camera.position.x) * 0.04;
    state.camera.position.y += (state.pointer.y * 1 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <group ref={g}>
        <mesh geometry={vGeo}>
          <meshStandardMaterial color="#C0C7D1" metalness={0.95} roughness={0.22} />
        </mesh>
        <mesh geometry={xGeo} position={[0.2, 0.4, 0]}>
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={0.9}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Particles({ count = 600 }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
    for (let i = 0; i < count * 3; i++) a[i] = rnd() * 24;
    return a;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#00D9FF" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function Shards() {
  const items = [
    [-5, 2, -3],
    [5.5, -1.5, -2],
    [-4, -2.5, -1],
    [4, 3, -4],
    [0, -4, -3],
  ] as const;
  return (
    <>
      {items.map((p, i) => (
        <Float key={i} speed={1 + i * 0.3} floatIntensity={1.2} rotationIntensity={1}>
          <mesh position={[p[0], p[1], p[2]]} rotation={[i, i * 0.5, 0]}>
            <octahedronGeometry args={[0.35 + (i % 2) * 0.2, 0]} />
            <meshStandardMaterial
              color={i % 2 ? "#2563EB" : "#C0C7D1"}
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#2563EB" />
      <pointLight position={[4, 2, 2]} intensity={25} color="#00D9FF" />
      <Emblem />
      <Shards />
      <Particles />
    </Canvas>
  );
}
