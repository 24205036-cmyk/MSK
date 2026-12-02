import { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function CopperHandiModel({ pointer }: { pointer: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const steamGroupRef = useRef<THREE.Group>(null);
  const saffronRef = useRef<THREE.Points>(null);

  // Lathe profile for authentic rounded copper biryani handi
  const handiGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.72, -1.03),
      new THREE.Vector2(1.22, -0.78),
      new THREE.Vector2(1.48, -0.35),
      new THREE.Vector2(1.52, 0.12),
      new THREE.Vector2(1.36, 0.56),
      new THREE.Vector2(1.06, 0.78),
      new THREE.Vector2(1.18, 0.92),
      new THREE.Vector2(1.14, 0.96),
      new THREE.Vector2(0.98, 0.8),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Saffron & warm spice particle positions
  const saffronParticles = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 0.8 + (i % 7) * 0.24;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = ((i % 12) - 4) * 0.28 + 0.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65;
    }
    return positions;
  }, []);

  // Soft steam puff offsets
  const steamPuffs = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: Math.sin(i * 1.3) * 0.45,
        z: Math.cos(i * 1.7) * 0.35,
        speed: 0.28 + (i % 4) * 0.08,
        phase: i * 0.45,
        scale: 0.18 + (i % 3) * 0.09,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.32 + Math.sin(t * 0.35) * 0.12;
      const targetRotX = 0.22 + pointer.y * 0.15;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.06;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.06;
    }

    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((child, idx) => {
        const puff = steamPuffs[idx];
        const cycle = (t * puff.speed + puff.phase) % 2.4;
        const progress = cycle / 2.4;
        child.position.y = 0.85 + progress * 1.9;
        child.position.x = puff.x + Math.sin(t * 0.9 + puff.phase) * 0.12;
        const s = puff.scale * (0.7 + progress * 1.45);
        child.scale.set(s, s * 1.2, s);
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        if (mat) {
          mat.opacity = Math.sin(progress * Math.PI) * 0.16;
        }
      });
    }

    if (saffronRef.current) {
      saffronRef.current.rotation.y = t * 0.14;
      saffronRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.25}>
        <group ref={groupRef} position={[0, -0.35, 0]}>
          {/* Main Hammered Copper Handi Body */}
          <mesh geometry={handiGeometry} castShadow receiveShadow>
            <meshStandardMaterial
              color="#C46B45"
              metalness={0.78}
              roughness={0.26}
              envMapIntensity={1.2}
            />
          </mesh>

          {/* Decorative Espresso-Bronze Rim Band */}
          <mesh position={[0, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.38, 0.035, 16, 48]} />
            <meshStandardMaterial color="#8F4327" metalness={0.85} roughness={0.22} />
          </mesh>

          {/* Brass / Copper Side Handles */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 1.46, 0.25, 0]}
              rotation={[0, side * 0.2, side * 0.35]}
            >
              <torusGeometry args={[0.24, 0.038, 12, 24, Math.PI * 1.2]} />
              <meshStandardMaterial color="#D98B5F" metalness={0.85} roughness={0.22} />
            </mesh>
          ))}

          {/* Aromatic Saffron Biryani Dome Inside Handi */}
          <mesh position={[0, 0.72, 0]} scale={[1, 0.32, 1]}>
            <sphereGeometry args={[0.98, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#D98B4E" roughness={0.85} metalness={0.05} />
          </mesh>

          {/* Tilted Copper Lid Resting Gracefully */}
          <group position={[0.62, 1.12, -0.35]} rotation={[0.45, 0.2, -0.58]}>
            <mesh>
              <coneGeometry args={[0.88, 0.24, 36]} />
              <meshStandardMaterial color="#B55A38" metalness={0.8} roughness={0.24} />
            </mesh>
            <mesh position={[0, 0.16, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#E5A276" metalness={0.88} roughness={0.18} />
            </mesh>
          </group>

          {/* Rising Natural Steam */}
          <group ref={steamGroupRef}>
            {steamPuffs.map((puff, idx) => (
              <mesh key={idx} position={[puff.x, 0.9, puff.z]}>
                <sphereGeometry args={[1, 12, 12]} />
                <meshBasicMaterial color="#FFF9F0" transparent opacity={0.12} depthWrite={false} />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      {/* Floating Saffron & Spice Motes */}
      <points ref={saffronRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={saffronParticles.length / 3}
            array={saffronParticles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#C46B45" size={0.065} sizeAttenuation transparent opacity={0.85} />
      </points>
    </group>
  );
}

export function HeroHandiScene({ pointer }: { pointer: { x: number; y: number } }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (reducedMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.7, 5.1], fov: 38 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.15} color="#FFF9F0" />
        <directionalLight position={[4, 6, 5]} intensity={2.3} color="#FFF4E0" />
        <pointLight position={[-3, 2, 3]} intensity={1.2} color="#C46B45" />
        <pointLight position={[2, -2, 2]} intensity={0.8} color="#F2E5D0" />
        <CopperHandiModel pointer={pointer} />
      </Canvas>
    </div>
  );
}
