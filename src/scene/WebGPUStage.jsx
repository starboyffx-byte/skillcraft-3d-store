import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three/webgpu";
import {
  color,
  cos,
  mix,
  normalLocal,
  positionLocal,
  sin,
  time,
  uniform,
  uv
} from "three/tsl";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";

extend(THREE);

const CHAPTER_COLORS = [
  new THREE.Color("#e2a856"), // Prologue: Amber Brass
  new THREE.Color("#06b6d4"), // Act I: Autonomous Agents Cyan
  new THREE.Color("#4f46e5"), // Act II: Spatial Craft Indigo
  new THREE.Color("#10b981"), // Act III: 0% Settlement Emerald
  new THREE.Color("#f59e0b")  // Finale: Commission Gold
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn("WebGPU stage fallback:", err?.message || err);
  }
  render() {
    if (this.state.hasError) {
      return <div className="stage-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

function FormaSculpture({ scrollProgressRef, paused, reducedMotion }) {
  const gltf = useGLTF("/models/nexus-sculpture.glb");
  const rootRef = useRef(null);

  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    return clone;
  }, [gltf.scene]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    const progress = scrollProgressRef?.current ?? 0;

    if (!paused && !reducedMotion) {
      rootRef.current.rotation.y += dt * (0.28 + progress * 0.45);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        state.pointer.y * 0.22 + progress * Math.PI * 0.38,
        0.06
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -state.pointer.x * 0.18,
        0.06
      );
    } else {
      rootRef.current.rotation.y = progress * Math.PI * 1.4;
    }
  });

  return (
    <Float
      speed={paused || reducedMotion ? 0 : 1.2}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group ref={rootRef} position={[0, 0.25, 0]} scale={1.15}>
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

function ProceduralSculptureFallback({ scrollProgressRef, paused, reducedMotion }) {
  const ref = useRef(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const progress = scrollProgressRef?.current ?? 0;
    if (!paused && !reducedMotion) {
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    }
    ref.current.rotation.x = progress * Math.PI * 0.5;
  });
  return (
    <group ref={ref} position={[0, 0.25, 0]}>
      <mesh>
        <octahedronGeometry args={[0.9, 1]} />
        <meshStandardNodeMaterial color="#e2a856" metalness={0.85} roughness={0.18} wireframe />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.65, 0.035, 16, 96]} />
        <meshStandardNodeMaterial color="#10b981" metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  );
}

function TSLHorizonField({ scrollProgressRef }) {
  const accentUniform = useMemo(() => uniform(new THREE.Color("#e2a856")), []);
  const lookColor = useMemo(() => new THREE.Color(), []);

  const horizonMaterial = useMemo(() => {
    const mat = new THREE.MeshBasicNodeMaterial({
      wireframe: true,
      transparent: true,
      opacity: 0.26
    });
    const waveA = sin(positionLocal.x.mul(1.05).add(time.mul(0.75)));
    const waveB = cos(positionLocal.y.mul(1.15).sub(time.mul(0.55)));
    mat.positionNode = positionLocal.add(normalLocal.mul(waveA.add(waveB).mul(0.24)));
    mat.colorNode = mix(color(0x10131e), accentUniform, uv().y.mul(0.85).add(0.12));
    return mat;
  }, [accentUniform]);

  useEffect(() => () => horizonMaterial.dispose(), [horizonMaterial]);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);
    const scaled = p * (CHAPTER_COLORS.length - 1);
    const idx = Math.floor(scaled);
    const nextIdx = Math.min(idx + 1, CHAPTER_COLORS.length - 1);
    const frac = scaled - idx;
    lookColor.copy(CHAPTER_COLORS[idx]).lerp(CHAPTER_COLORS[nextIdx], frac);
    accentUniform.value.copy(lookColor);
  });

  return (
    <mesh rotation={[-Math.PI / 2.25, 0, 0]} position={[0, -2.15, -2.2]} material={horizonMaterial}>
      <planeGeometry args={[20, 12, 64, 40]} />
    </mesh>
  );
}

function CameraSplineChoreographer({ scrollProgressRef, paused, reducedMotion }) {
  const { camera } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.4, 0.4, 6.2),
        new THREE.Vector3(-1.8, 0.9, 5.2),
        new THREE.Vector3(1.6, 0.25, 5.5),
        new THREE.Vector3(-0.9, -0.15, 4.9),
        new THREE.Vector3(0.0, 0.35, 5.8)
      ]),
    []
  );

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);
    curve.getPointAt(p, targetVec);

    if (!paused && !reducedMotion) {
      targetVec.x += state.pointer.x * 0.24;
      targetVec.y += state.pointer.y * 0.16;
    }

    camera.position.lerp(targetVec, 0.08);
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

export default function WebGPUStage({ scrollProgressRef, paused = false, onBackendReady }) {
  const reducedMotion = useReducedMotion();

  return (
    <CanvasErrorBoundary>
      <div className="webgpu-stage-wrap" aria-hidden="true">
        <Canvas
          camera={{ position: [0.4, 0.4, 6.2], fov: 44 }}
          dpr={[1, 1.75]}
          gl={async (props) => {
            const initWithBackend = async (forceWebGL) => {
              const renderer = new THREE.WebGPURenderer({
                ...props,
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
                forceWebGL
              });
              await renderer.init();
              return renderer;
            };

            try {
              const renderer = await Promise.race([
                initWithBackend(false),
                new Promise((_, reject) =>
                  setTimeout(() => reject(new Error("WebGPU init timeout")), 2500)
                )
              ]);
              const isWebGPU = Boolean(renderer.backend?.isWebGPUBackend);
              onBackendReady?.(isWebGPU ? "WebGPU" : "WebGL2 Fallback");
              return renderer;
            } catch {
              const fallbackRenderer = await initWithBackend(true);
              onBackendReady?.("WebGL2 Fallback");
              return fallbackRenderer;
            }
          }}
        >
          <ambientLight intensity={0.5} />
          <hemisphereLight args={["#fef3c7", "#09080d", 0.75]} />
          <directionalLight position={[4, 6, 5]} intensity={2.6} color="#fff7ed" />
          <pointLight position={[-4, -2, 3]} intensity={14} color="#06b6d4" />
          <pointLight position={[3, 2, -2]} intensity={12} color="#e2a856" />

          <CameraSplineChoreographer
            scrollProgressRef={scrollProgressRef}
            paused={paused}
            reducedMotion={reducedMotion}
          />

          <CanvasErrorBoundary>
            <Suspense
              fallback={
                <ProceduralSculptureFallback
                  scrollProgressRef={scrollProgressRef}
                  paused={paused}
                  reducedMotion={reducedMotion}
                />
              }
            >
              <FormaSculpture
                scrollProgressRef={scrollProgressRef}
                paused={paused}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </CanvasErrorBoundary>

          <TSLHorizonField scrollProgressRef={scrollProgressRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
