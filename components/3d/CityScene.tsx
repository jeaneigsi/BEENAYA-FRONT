import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Instances, Instance, Environment, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const BuildingBlock = ({ position, scale, color }: { position: [number, number, number], scale: [number, number, number], color: string }) => {
  return (
    <Instance
      position={position}
      scale={scale}
      color={color}
    />
  );
};

const CityLayout = () => {
  const count = 40;
  const range = 20;
  
  const buildings = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * range * 2;
      const z = (Math.random() - 0.5) * range * 2;
      const height = Math.random() * 4 + 1;
      const width = Math.random() * 2 + 0.5;
      const depth = Math.random() * 2 + 0.5;
      
      // Determine color based on "zoning"
      let color = '#2D3138'; // Default graphite
      const rand = Math.random();
      if (rand > 0.9) color = '#29F1C3'; // Turquoise highlight
      else if (rand > 0.8) color = '#F2E94E'; // Yellow highlight
      
      temp.push({ position: [x, height / 2 - 5, z] as [number, number, number], scale: [width, height, depth] as [number, number, number], color });
    }
    return temp;
  }, []);

  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Instances range={count}>
        <boxGeometry />
        <meshStandardMaterial
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.8}
          wireframe={false}
        />
        {buildings.map((b, i) => (
          <BuildingBlock key={i} {...b} />
        ))}
      </Instances>
      
      {/* Wireframe overlay for blueprint effect */}
       <Instances range={count}>
        <boxGeometry />
        <meshBasicMaterial
          color="#29F1C3"
          wireframe
          transparent
          opacity={0.15}
        />
        {buildings.map((b, i) => (
          <BuildingBlock key={`wire-${i}`} {...b} />
        ))}
      </Instances>
    </group>
  );
};

const Particles = () => {
  const count = 200;
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.05, 0]} />
      <meshBasicMaterial color="#29F1C3" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
};


export const CityScene = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas gl={{ antialias: true, toneMapping: THREE.ReinhardToneMapping, toneMappingExposure: 1.5 }}>
        <PerspectiveCamera makeDefault position={[0, 5, 15]} fov={50} />
        <color attach="background" args={['#0B0D10']} />
        <fog attach="fog" args={['#0B0D10', 10, 35]} />
        
        <ambientLight intensity={0.5} color="#29F1C3" />
        <pointLight position={[10, 10, 10]} intensity={1} color="#F2E94E" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#29F1C3" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <CityLayout />
        </Float>
        
        <Particles />
        <Environment preset="city" />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal opacity-80" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
    </div>
  );
};
