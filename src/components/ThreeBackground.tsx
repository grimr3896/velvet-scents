import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function GoldParticles({ count = 150 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 15;
      p[i * 3 + 1] = (Math.random() - 0.5) * 15;
      p[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.001;
      ref.current.rotation.x += 0.0005;
      
      // Subtle floating motion
      const time = state.clock.getElapsedTime();
      ref.current.position.y = Math.sin(time * 0.2) * 0.2;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#d4af37"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function FloatingBottle({ position, color, speed, distort }: { position: [number, number, number], color: string, speed: number, distort: number }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (mesh.current) {
      const time = state.clock.getElapsedTime();
      mesh.current.rotation.x = Math.cos(time / 4) / 4;
      mesh.current.rotation.y = Math.sin(time / 4) / 4;
      mesh.current.position.y = position[1] + Math.sin(time * speed) * 0.3;
    }
  });

  return (
    <Float speed={speed * 2} rotationIntensity={1} floatIntensity={1}>
      <Sphere ref={mesh} args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={distort}
          radius={1}
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </Float>
  );
}

export const ThreeBackground = () => {
  return (
    <div className="absolute inset-0 z-20 opacity-90">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#d4af37" />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        
        <GoldParticles count={200} />
        
        <FloatingBottle position={[-3, 2, -2]} color="#d4af37" speed={1.5} distort={0.4} />
        <FloatingBottle position={[4, -1, -3]} color="#f5f1e8" speed={1.2} distort={0.3} />
        <FloatingBottle position={[-2, -3, -1]} color="#d4af37" speed={1.8} distort={0.5} />
        <FloatingBottle position={[2, 3, -4]} color="#1a1a2e" speed={1.1} distort={0.2} />
        
        <fog attach="fog" args={['#1a1a2e', 5, 25]} />
      </Canvas>
    </div>
  );
};
