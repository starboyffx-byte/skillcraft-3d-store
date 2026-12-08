import React, { Component, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <div className="hero-fallback-orb" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

function KineticCore() {
  const coreRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = state.pointer.x * 0.45;
    const py = state.pointer.y * 0.35;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += (py - coreRef.current.rotation.x) * 0.05;
      coreRef.current.rotation.z += (px - coreRef.current.rotation.z) * 0.04;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.25;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.3;
      ringBRef.current.rotation.z = Math.PI / 4 + Math.cos(t * 0.3) * 0.2;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={coreRef} scale={1.32}>
          <torusKnotGeometry args={[1, 0.32, 180, 28]} />
          <MeshDistortMaterial
            color="#10b981"
            emissive="#0b3b2e"
            emissiveIntensity={0.7}
            roughness={0.18}
            metalness={0.85}
            distort={0.22}
            speed={2.2}
          />
        </mesh>
      </Float>

      <mesh ref={ringARef} scale={2.45}>
        <torusGeometry args={[1, 0.015, 16, 120]} />
        <meshStandardMaterial color="#818cf8" emissive="#4f46e5" emissiveIntensity={1.2} />
      </mesh>

      <mesh ref={ringBRef} scale={2.85}>
        <torusGeometry args={[1, 0.012, 16, 120]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.1} />
      </mesh>

      <Sparkles count={90} scale={7} size={2.4} speed={0.45} color="#a7f3d0" opacity={0.75} />
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <div className="hero-canvas-shell" aria-hidden="true">
      <WebGLErrorBoundary>
        <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 5.4], fov: 46 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#a7f3d0" />
          <pointLight position={[-4, -3, 3]} intensity={1.8} color="#818cf8" />
          <KineticCore />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
