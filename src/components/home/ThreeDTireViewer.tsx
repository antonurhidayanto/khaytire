import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  ContactShadows,
  Float,
  useGLTF,
  Center
} from "@react-three/drei";
import * as THREE from "three";

// Photorealistic Tire Model - Clean Version
const RealMaxxisGLBTire = (props: any) => {
  const tireRef = useRef<THREE.Group>(null);
  
  // Load the premium GLB model with type safety
  const { nodes, materials } = useGLTF('/models/sport_motorcycle_tires_(1).glb') as any;

  useFrame((_, delta) => {
    if (tireRef.current) {
      tireRef.current.rotation.y += delta * 0.4;
    }
  });

  // DYNAMIC MESH DETECTION
  // Find the mesh that likely represents the tire
  const tireMesh = (Object.values(nodes).find(
    (node: any) => node.isMesh && (node.name.toLowerCase().includes('tire') || node.name.toLowerCase().includes('surface'))
  ) || Object.values(nodes).find((node: any) => node.isMesh)) as THREE.Mesh;

  if (!tireMesh) return null;

  const geom = tireMesh.geometry as THREE.BufferGeometry;
  const tireMaterial = materials['Scene_-_Root'] || tireMesh.material;

  return (
    <group ref={tireRef} {...props}>
      <mesh 
        geometry={geom} 
        material={tireMaterial} 
        castShadow 
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]} 
      />
    </group>
  );
};

// Preload the specific model path
useGLTF.preload('/models/sport_motorcycle_tires_(1).glb');

const ThreeDTireViewer = () => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing rounded-xl overflow-hidden pointer-events-auto">
      <Canvas
        camera={{ position: [2, 1, 3], fov: 40 }}
        gl={{ antialias: true, preserveDrawingBuffer: true, toneMappingExposure: 1.2 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={3} castShadow />
        <pointLight position={[-5, 2, -5]} intensity={2} color="#ef4444" />
        <spotLight position={[0, -2, 5]} angle={0.5} penumbra={1} intensity={1.5} color="#ffffff" />
        
        <Environment preset="studio" />

        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
            <Center>
              <RealMaxxisGLBTire rotation={[0.1, -Math.PI / 6, 0.05]} scale={3} />
            </Center>
          </Float>
        </Suspense>

        <ContactShadows position={[0, -1.5, 0]} opacity={0.8} scale={10} blur={2} far={4} color="#000000" />

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
          autoRotate={false}
        />
      </Canvas>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground pointer-events-none bg-card/60 px-5 py-2.5 rounded-full backdrop-blur-md border border-border shadow-xl">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9l-3 3 3 3" /><path d="M9 5l3-3 3 3" /><path d="M15 19l-3 3-3-3" /><path d="M19 9l3 3-3 3" />
          <line x1="2" y1="12" x2="22" y2="12" /><line x1="12" y1="2" x2="12" y2="22" />
        </svg>
        <span className="text-[10px] uppercase tracking-[0.2em] font-black">
          INTERAKSI 360° (REAL 3D)
        </span>
      </div>
    </div>
  );
};

export default ThreeDTireViewer;
