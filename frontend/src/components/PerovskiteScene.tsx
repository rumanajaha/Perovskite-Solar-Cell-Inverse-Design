import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Octahedron({ position, scale = 1, color = "#38BDF8" }: { position: [number, number, number]; scale?: number; color?: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * 0.2;
      ref.current.rotation.y = s.clock.elapsedTime * 0.15;
    }
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color={color}
        transmission={0.85}
        thickness={1.2}
        roughness={0.05}
        ior={1.6}
        clearcoat={1}
        clearcoatRoughness={0.1}
        emissive={color}
        emissiveIntensity={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

function Sphere({ position, color = "#F59E0B" }: { position: [number, number, number]; color?: string }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.18, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
    </mesh>
  );
}

function Lattice() {
  const group = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame(() => {
    if (group.current) {
      const targetY = mouse.x * 0.6;
      const targetX = -mouse.y * 0.4;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    }
  });

  const positions = useMemo(() => {
    const arr: { p: [number, number, number]; s: [number, number, number] }[] = [];
    const step = 2.4;
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          arr.push({
            p: [x * step, y * step, z * step],
            s: [x * step + step / 2, y * step + step / 2, z * step + step / 2],
          });
        }
      }
    }
    return arr;
  }, []);

  return (
    <group ref={group}>
      {positions.map((n, i) => (
        <Octahedron
          key={i}
          position={n.p}
          scale={0.55}
          color={i % 7 === 0 ? "#F59E0B" : "#38BDF8"}
        />
      ))}
      {positions.map((n, i) => (
        <Sphere key={"s" + i} position={n.s} color={i % 5 === 0 ? "#38BDF8" : "#F59E0B"} />
      ))}
    </group>
  );
}

function CirclingLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((s) => {
    if (ref.current) {
      const t = s.clock.elapsedTime * 0.6;
      ref.current.position.x = Math.cos(t) * 6;
      ref.current.position.z = Math.sin(t) * 6;
      ref.current.position.y = Math.sin(t * 0.7) * 3;
    }
  });
  return <pointLight ref={ref} color="#38BDF8" intensity={80} distance={20} />;
}

export function PerovskiteScene() {
  return (
    <Canvas camera={{ position: [0, 0, 9], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={["#020617"]} />
      <ambientLight intensity={0.25} />
      <CirclingLight />
      <pointLight position={[-6, -4, 4]} color="#F59E0B" intensity={30} distance={15} />
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Lattice />
      </Float>
      <Environment preset="night" />
    </Canvas>
  );
}
