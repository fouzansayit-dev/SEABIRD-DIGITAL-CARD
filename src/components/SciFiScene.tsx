import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

function OrbitalRings() {
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      ringsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={ringsRef}>
      {/* Inner subtle ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.01, 16, 100]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.4} />
      </mesh>
      {/* Middle accent ring */}
      <mesh rotation={[Math.PI / 2.2, Math.PI / 8, 0]}>
        <torusGeometry args={[2.1, 0.018, 16, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.5} />
      </mesh>
      {/* Outer thin ring */}
      <mesh rotation={[Math.PI / 1.8, -Math.PI / 6, 0]}>
        <torusGeometry args={[2.3, 0.012, 16, 100]} />
        <meshBasicMaterial color="#ec4899" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function SciFiOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const logoMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const logoTexture = useTexture('/logo.png');
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Very slow rotation for the globe
      meshRef.current.rotation.y = t * 0.08;
    }
    // Pulse the logo's brightness to make it feel alive and highly attractive
    if (logoMaterialRef.current) {
      logoMaterialRef.current.emissiveIntensity = 4 + Math.sin(t * 3) * 1.5;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.8}>
      {/* Outer Holographic Globe Field - Minimalistic, Clean Blue */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.8, 24, 24]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.5}
          wireframe={true}
          transparent={true}
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>
      


      {/* Main Central Holographic Logo - Extremely Bright, Massive and Bold */}
      <mesh>
        <planeGeometry args={[2.8, 2.8]} />
        <meshStandardMaterial 
          ref={logoMaterialRef}
          map={logoTexture}
          emissive="#ffffff"
          emissiveMap={logoTexture}
          emissiveIntensity={6}
          transparent={true}
          side={THREE.DoubleSide}
          toneMapped={false}
          depthTest={false}
        />
      </mesh>

    </Float>
  );
}

export function SciFiScene() {
  return (
    <div className="w-full h-full relative z-10 cursor-move">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }}>
        <ambientLight intensity={1.2} />
        {/* Dual-tone vibrant lighting */}
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={4} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={3} color="#38bdf8" />
        
        {/* Interactive Sci-Fi Elements */}
        <SciFiOrb />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
