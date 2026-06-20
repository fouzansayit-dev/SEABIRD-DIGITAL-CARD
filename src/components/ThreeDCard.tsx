import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PresentationControls, Environment, Text, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function BusinessCard() {
  const cardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cardRef.current) {
      cardRef.current.rotation.z = Math.sin(t / 2) * 0.02;
      cardRef.current.rotation.x = Math.cos(t / 2) * 0.02;
    }
  });

  return (
    <group ref={cardRef}>
      {/* Premium Glass Card Body */}
      <RoundedBox args={[3.2, 2.0, 0.05]} radius={0.1} smoothness={4}>
        <meshPhysicalMaterial 
          color="#ffffff"
          metalness={0.1}
          roughness={0.2}
          transmission={0.9}
          thickness={0.5}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </RoundedBox>
      
      {/* Canadian Red Accent Band */}
      <mesh position={[0, 0.7, 0.03]}>
        <planeGeometry args={[3.1, 0.1]} />
        <meshBasicMaterial color="#D62828" />
      </mesh>

      {/* Main Text */}
      <Text
        position={[0, 0.2, 0.03]}
        fontSize={0.25}
        color="#0F172A"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZJhjp-Ek-_EeA.woff"
        anchorX="center"
        anchorY="middle"
        fontWeight={800}
      >
        SEABIRD IMMIGRATION
      </Text>

      {/* Subtitle */}
      <Text
        position={[0, -0.2, 0.03]}
        fontSize={0.09}
        color="#334155"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZJhjp-Ek-_EeA.woff"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.8}
        textAlign="center"
      >
        Your Trusted Partner for Canadian Immigration
      </Text>
      
      {/* Details */}
      <Text
        position={[0, -0.6, 0.03]}
        fontSize={0.07}
        color="#64748B"
        anchorX="center"
        anchorY="middle"
      >
        Edmonton, AB • +1 587 524 0800
      </Text>
    </group>
  );
}

export function ThreeDCard() {
  return (
    <div className="w-full h-full relative z-10 cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
        <Environment preset="city" />
        <PresentationControls
          global={true}
          rotation={[0, 0, 0]}
          polar={[-0.4, 0.2]}
          azimuth={[-0.5, 0.5]}
          snap={true}
        >
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <BusinessCard />
          </Float>
        </PresentationControls>
      </Canvas>
    </div>
  );
}
