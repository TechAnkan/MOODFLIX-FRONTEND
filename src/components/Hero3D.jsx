import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import { useRef } from 'react';

function AnimatedSphere() {
  const sphereRef = useRef();

  useFrame(({ clock }) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={2}>
      <Sphere visible args={[1, 100, 200]} scale={2} ref={sphereRef}>
        <MeshDistortMaterial 
          color="#8b5cf6" 
          attach="material" 
          distort={0.5} 
          speed={2} 
          roughness={0.1} 
          metalness={0.8}
          emissive="#4c1d95"
          emissiveIntensity={0.5}
        />
      </Sphere>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 bg-gray-950">
      <Canvas className="w-full h-full" camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#c084fc" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#3b82f6" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <AnimatedSphere />
        
        {/* Decorative secondary spheres */}
        <Float speed={1.5} rotationIntensity={1.5} floatIntensity={3} position={[-4, 2, -2]}>
          <Sphere visible args={[0.5, 32, 32]}>
             <meshStandardMaterial color="#ec4899" roughness={0.2} metalness={0.8} emissive="#be185d" />
          </Sphere>
        </Float>
        
        <Float speed={2.5} rotationIntensity={1} floatIntensity={2} position={[4, -2, -1]}>
          <Sphere visible args={[0.7, 32, 32]}>
             <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} emissive="#1d4ed8" />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} enablePan={false} />
      </Canvas>
    </div>
  );
}

