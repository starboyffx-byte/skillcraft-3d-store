import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const PILLAR_THEMES = {
  agents: {
    core: "#6366f1",
    emissive: "#312e81",
    ringA: "#06b6d4",
    ringB: "#818cf8",
    speed: 0.34
  },
  funnel: {
    core: "#06b6d4",
    emissive: "#0e7490",
    ringA: "#38bdf8",
    ringB: "#10b981",
    speed: 0.44
  },
  settlement: {
    core: "#10b981",
    emissive: "#065f46",
    ringA: "#34d399",
    ringB: "#f59e0b",
    speed: 0.28
  }
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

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

function SpatialEngine({ activePillar = "agents", paused = false, reducedMotion = false }) {
  const groupRef = useRef(null);
  const innerRef = useRef(null);
  const ringRef = useRef(null);
  const ringOuterRef = useRef(null);
  const nodesRef = useRef(null);
  const theme = PILLAR_THEMES[activePillar] || PILLAR_THEMES.agents;

  const orbitOffsets = useMemo(
    () => [
      { angle: 0, radius: 2.05, color: "#6366f1" },
      { angle: (Math.PI * 2) / 3, radius: 2.05, color: "#06b6d4" },
      { angle: (Math.PI * 4) / 3, radius: 2.05, color: "#10b981" }
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const shouldAnimate = !paused && !reducedMotion;

    if (groupRef.current && shouldAnimate) {
      groupRef.current.rotation.y += dt * theme.speed;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.28 + Math.sin(state.clock.elapsedTime * 0.45) * 0.08,
        0.08
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.16,
        0.08
      );
    }

    if (innerRef.current && shouldAnimate) {
      innerRef.current.rotation.y -= dt * 0.52;
      innerRef.current.rotation.z += dt * 0.25;
    }

    if (ringRef.current && shouldAnimate) {
      ringRef.current.rotation.z += dt * 0.3;
    }

    if (ringOuterRef.current && shouldAnimate) {
      ringOuterRef.current.rotation.x -= dt * 0.22;
      ringOuterRef.current.rotation.y += dt * 0.18;
    }

    if (nodesRef.current && shouldAnimate) {
      nodesRef.current.rotation.y += dt * 0.55;
    }
  });

  const floatSpeed = paused || reducedMotion ? 0 : 1.4;

  return (
    <Float speed={floatSpeed} rotationIntensity={reducedMotion ? 0 : 0.25} floatIntensity={reducedMotion ? 0 : 0.45}>
      <group ref={groupRef}>
        <mesh>
          <torusKnotGeometry args={[1.05, 0.31, 180, 32]} />
          <MeshDistortMaterial
            color={theme.core}
            emissive={theme.emissive}
            emissiveIntensity={0.7}
            roughness={0.14}
            metalness={0.86}
            distort={reducedMotion ? 0.08 : 0.22}
            speed={paused || reducedMotion ? 0 : 1.7}
          />
        </mesh>

        <mesh ref={innerRef} scale={0.56}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            roughness={0.08}
            metalness={0.2}
            transmission={0.65}
            thickness={0.6}
            ior={1.45}
            wireframe
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.28, 0]}>
          <torusGeometry args={[2.05, 0.022, 16, 128]} />
          <meshStandardMaterial color={theme.ringA} emissive={theme.ringA} emissiveIntensity={0.95} />
        </mesh>

        <mesh ref={ringOuterRef} rotation={[-Math.PI / 3.1, -0.4, 0.35]}>
          <torusGeometry args={[2.38, 0.016, 14, 128]} />
          <meshStandardMaterial color={theme.ringB} emissive={theme.ringB} emissiveIntensity={0.85} />
        </mesh>

        <group ref={nodesRef}>
          {orbitOffsets.map((node, index) => (
            <mesh
              key={index}
              position={[
                Math.cos(node.angle) * node.radius,
                Math.sin(node.angle * 2) * 0.28,
                Math.sin(node.angle) * node.radius
              ]}
            >
              <octahedronGeometry args={[0.13, 0]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={1.25}
                roughness={0.2}
                metalness={0.7}
              />
            </mesh>
          ))}
        </group>

        {!reducedMotion && (
          <Sparkles count={42} scale={5.4} size={2.2} speed={paused ? 0 : 0.32} opacity={0.6} color="#93c5fd" />
        )}
      </group>
    </Float>
  );
}

export default function HeroCanvas({ activePillar = "agents", paused = false }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <WebGLErrorBoundary>
      <div className="hero-canvas-shell" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0.25, 6.2], fov: 44 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.45} />
          <hemisphereLight args={["#93c5fd", "#090d16", 0.65]} />
          <directionalLight position={[5, 5, 5]} intensity={2.4} color="#c7d2fe" />
          <pointLight position={[-4, -3, 3]} intensity={12} color="#10b981" />
          <pointLight position={[3, 2, -2]} intensity={10} color="#06b6d4" />
          <SpatialEngine activePillar={activePillar} paused={paused} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
