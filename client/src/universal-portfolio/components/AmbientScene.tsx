import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group } from "three";
import { useLocation } from "react-router-dom";
import { useTheme } from "./ThemeProvider";

function Network({ color, pathname }: { color: string; pathname: string }) {
  const group = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current = { x: event.clientX / window.innerWidth * 2 - 1, y: event.clientY / window.innerHeight * 2 - 1 };
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const positions = useMemo(() => {
    const values = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      values[i * 3] = Math.sin(i * 127.1) * 11;
      values[i * 3 + 1] = Math.cos(i * 77.7) * 7;
      values[i * 3 + 2] = Math.sin(i * 43.3) * 4;
    }
    return values;
  }, []);
  const connections = useMemo(() => {
    const values = new Float32Array(32 * 6);
    for (let i = 0; i < 32; i++) {
      values.set(positions.subarray(i * 3, i * 3 + 3), i * 6);
      values.set(positions.subarray((i + 1) * 3, (i + 2) * 3), i * 6 + 3);
    }
    return values;
  }, [positions]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.z += Math.min(delta, 0.05) * 0.012;
    group.current.rotation.y += (pointer.current.x * 0.12 - group.current.rotation.y) * 0.015;
    group.current.rotation.x += (-pointer.current.y * 0.08 - group.current.rotation.x) * 0.015;
  });

  return (
    <group ref={group} rotation={[0, 0, pathname.length * 0.01]}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color={color} size={0.045} transparent opacity={0.75} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[connections, 3]} /></bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.12} />
      </lineSegments>
      <mesh position={[4.5, 0, -3]} rotation={[0.8, 0.4, 0]}>
        <torusGeometry args={[2.8, 0.006, 8, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.24} />
      </mesh>
      <mesh position={[4.5, 0, -3]} rotation={[1.1, -0.5, 0]}>
        <torusGeometry args={[3.5, 0.006, 8, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function AmbientScene({ visible }: { visible: boolean }) {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const color = theme === "night" ? "#67e8f9" : theme === "afternoon" ? "#ea580c" : "#2563eb";
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 55 }} gl={{ alpha: true, antialias: false }} fallback={<div />}>
        <Network color={color} pathname={pathname} />
      </Canvas>
    </div>
  );
}
