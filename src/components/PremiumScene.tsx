import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function CrystalSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t / 4) * Math.PI;
      meshRef.current.rotation.x = Math.cos(t / 4) * Math.PI;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} castShadow>
        {/* Elegant abstract shape representing global pathways */}
        <torusKnotGeometry args={[1.2, 0.35, 256, 64]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={1}
          thickness={0.5}
          chromaticAberration={0.08}
          anisotropicBlur={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          roughness={0.15}
          transmission={1}
          ior={1.5}
          color="#fdf2f8" // Very soft pink/rose tint
          attenuationDistance={2}
          attenuationColor="#e0f2fe" // Very soft sky tint
        />
      </mesh>
      {/* Subtle brand accent core */}
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshPhysicalMaterial 
          color="#f43f5e" // Soft rose/coral
          emissive="#f43f5e"
          emissiveIntensity={0.2}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

export function PremiumScene() {
  return (
    <div className="w-full h-full relative z-10 cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} shadows>
        <ambientLight intensity={2} />
        {/* Warm light from top right */}
        <spotLight position={[10, 20, 10]} angle={0.2} penumbra={1} intensity={2.5} color="#ffe4e6" castShadow />
        {/* Cool light from bottom left */}
        <directionalLight position={[-10, -10, -10]} intensity={1.5} color="#e0f2fe" />
        <Environment preset="city" />
        
        <CrystalSculpture />
        
        <ContactShadows position={[0, -2.5, 0]} opacity={0.2} scale={10} blur={3} far={4} color="#a8a29e" />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
