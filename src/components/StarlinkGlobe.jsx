import React, { Suspense, useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Custom loader placeholder
export function GlobePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center relative min-h-[300px]">
      {/* Outer spinning ring */}
      <div className="absolute w-44 h-44 border border-dashed border-purple-500/20 rounded-full animate-spin [animation-duration:20s]" />
      {/* Inner spinning ring */}
      <div className="absolute w-32 h-32 border-2 border-purple-500/20 border-t-purple-500/50 border-b-purple-500/50 rounded-full animate-spin [animation-duration:4s]" />
      {/* Pulse glow center */}
      <div className="w-24 h-24 bg-purple-500/5 rounded-full blur-2xl animate-pulse" />
      <span className="absolute font-mono text-[9px] text-purple-400/50 uppercase tracking-widest">
        INITIALIZING CORE 3D...
      </span>
    </div>
  );
}

// Custom Fresnel Glow Shader
const FresnelShader = {
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    uniform vec3 uColor;
    uniform float uPower;
    uniform float uGlow;
    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      // Absolute value dot product works for both FrontSide and BackSide!
      float dotProduct = abs(dot(normal, viewDir));
      float intensity = pow(1.0 - dotProduct, uPower) * uGlow;
      
      gl_FragColor = vec4(uColor, intensity);
    }
  `
};

// Procedural satellites component using GPU shaders (1000 independent particles)
function Satellites() {
  const pointsRef = useRef();

  // Create radial gradient texture for soft-edged glowing particles
  const dotTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1.0)");
    gradient.addColorStop(0.15, "rgba(255, 255, 255, 1.0)"); // white hot core
    gradient.addColorStop(0.4, "rgba(107, 231, 255, 1.0)");  // solid cyan
    gradient.addColorStop(0.7, "rgba(107, 231, 255, 0.5)");  // soft outer glow
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  const count = 1000; // Increased to 1000 for denser constellation

  // Initialize attribute data for GPU processing
  const [positions, radii, inclinations, rotationsY, speeds, phases, twinkleSpeeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rads = new Float32Array(count);
    const incls = new Float32Array(count);
    const rotYs = new Float32Array(count);
    const spds = new Float32Array(count);
    const phs = new Float32Array(count);
    const twins = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Radii range: 2.15 to 2.65 units (floating above 1.9 radius Earth)
      const radius = 2.15 + Math.random() * 0.5;

      // Inclinations: fully distributed orbits (between -85 and 85 degrees in radians)
      const inclination = (Math.random() - 0.5) * Math.PI * 0.9;

      // Longitude of ascending node: 0 to 2pi (spread around the Y-axis)
      const rotationY = Math.random() * Math.PI * 2;

      // Velocities: 0.15 to 0.45
      const speed = 0.15 + Math.random() * 0.3;

      // Phase: random starting phase
      const phase = Math.random() * Math.PI * 2;

      // Twinkling speed
      const twinkleSpeed = 3.0 + Math.random() * 6.0;

      rads[i] = radius;
      incls[i] = inclination;
      rotYs[i] = rotationY;
      spds[i] = speed;
      phs[i] = phase;
      twins[i] = twinkleSpeed;

      // Initial position at t = 0
      const x = radius * Math.cos(phase);
      const z = radius * Math.sin(phase);

      const cosI = Math.cos(inclination);
      const sinI = Math.sin(inclination);
      const x1 = x * cosI;
      const y1 = x * sinI;

      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);

      pos[i * 3] = x1 * cosY + z * sinY;
      pos[i * 3 + 1] = y1;
      pos[i * 3 + 2] = -x1 * sinY + z * cosY;
    }

    return [pos, rads, incls, rotYs, spds, phs, twins];
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uTexture: { value: dotTexture }
  }), [dotTexture]);

  useFrame((state) => {
    if (pointsRef.current) {
      uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  const vertexShader = `
    uniform float uTime;
    attribute float aRadius;
    attribute float aInclination;
    attribute float aRotationY;
    attribute float aSpeed;
    attribute float aPhase;
    attribute float aTwinkleSpeed;
    varying float vTwinkle;

    void main() {
      // Calculate dynamic angle along the orbital circle
      float angle = aSpeed * uTime + aPhase;
      float x = aRadius * cos(angle);
      float z = aRadius * sin(angle);
      
      // Apply Z-axis rotation (inclination)
      float cosI = cos(aInclination);
      float sinI = sin(aInclination);
      float x1 = x * cosI;
      float y1 = x * sinI;
      
      // Apply Y-axis rotation (ascending node)
      float cosY = cos(aRotationY);
      float sinY = sin(aRotationY);
      
      vec3 pos = vec3(
        x1 * cosY + z * sinY,
        y1,
        -x1 * sinY + z * cosY
      );

      // Compute dynamic twinkle factor
      vTwinkle = 0.65 + 0.35 * sin(aTwinkleSpeed * uTime + aPhase);

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      
      // Size attenuation: scale size based on depth and apply twinkle scaling
      gl_PointSize = (32.0 * vTwinkle) / -mvPosition.z;
    }
  `;

  const fragmentShader = `
    uniform sampler2D uTexture;
    varying float vTwinkle;

    void main() {
      vec4 texColor = texture2D(uTexture, gl_PointCoord);
      // Bright cyan color
      vec3 cyanColor = vec3(0.42, 0.91, 1.0); // #6BE7FF
      
      // Blend texture and cyan color to preserve the white hot core
      gl_FragColor = vec4(texColor.rgb * cyanColor * 1.5, texColor.a * vTwinkle);
    }
  `;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aRadius" count={radii.length} array={radii} itemSize={1} />
        <bufferAttribute attach="attributes-aInclination" count={inclinations.length} array={inclinations} itemSize={1} />
        <bufferAttribute attach="attributes-aRotationY" count={rotationsY.length} array={rotationsY} itemSize={1} />
        <bufferAttribute attach="attributes-aSpeed" count={speeds.length} array={speeds} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={phases.length} array={phases} itemSize={1} />
        <bufferAttribute attach="attributes-aTwinkleSpeed" count={twinkleSpeeds.length} array={twinkleSpeeds} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </points>
  );
}

function GlobeModel() {
  const earthTexture = useTexture("/earth_texture_2k.png");

  const outerGroup = useRef();
  const innerGroup = useRef();

  // Setup texture parameters
  useEffect(() => {
    if (earthTexture) {
      earthTexture.colorSpace = THREE.SRGBColorSpace;
      earthTexture.wrapS = THREE.RepeatWrapping;
      earthTexture.wrapT = THREE.ClampToEdgeWrapping;
    }
  }, [earthTexture]);

  // Motion Y rotation, float, and mouse-parallax
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (outerGroup.current) {
      outerGroup.current.rotation.y = t * 0.4; // accelerated rotation speed
      outerGroup.current.position.y = Math.sin(t * 0.8) * 0.08; // subtle vertical float
    }

    if (innerGroup.current) {
      const mx = state.pointer.x;
      const my = state.pointer.y;

      const targetX = -my * 0.12;
      const targetY = mx * 0.12;

      innerGroup.current.rotation.x = THREE.MathUtils.lerp(
        innerGroup.current.rotation.x,
        targetX,
        0.05
      );
      innerGroup.current.rotation.y = THREE.MathUtils.lerp(
        innerGroup.current.rotation.y,
        targetY,
        0.05
      );
    }
  });

  return (
    <group ref={outerGroup}>
      <group ref={innerGroup}>
        {/* Procedural high-fidelity Earth mesh mapped with the original grid/continental texture */}
        <mesh>
          <sphereGeometry args={[1.9, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            emissiveMap={earthTexture}
            emissive={new THREE.Color("#6BE7FF")} // cyan glow
            emissiveIntensity={30.0} // high brightness to preserve glowing details
            color={new THREE.Color("#0a254c")} // rich space-blue oceans
            transparent
            opacity={0.95}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Outer Fresnel atmospheric glow (BackSide rendering to bleed into space) */}
        <mesh>
          <sphereGeometry args={[1.93, 64, 64]} />
          <shaderMaterial
            vertexShader={FresnelShader.vertexShader}
            fragmentShader={FresnelShader.fragmentShader}
            uniforms={{
              uColor: { value: new THREE.Color("#6BE7FF") },
              uPower: { value: 2.0 }, // lower power makes glow thicker and softer
              uGlow: { value: 2.5 }   // increased outer glow intensity
            }}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Inner Fresnel glow (FrontSide rendering to map volumetric color on the globe surface) */}
        <mesh>
          <sphereGeometry args={[1.905, 64, 64]} />
          <shaderMaterial
            vertexShader={FresnelShader.vertexShader}
            fragmentShader={FresnelShader.fragmentShader}
            uniforms={{
              uColor: { value: new THREE.Color("#0ea5e9") },
              uPower: { value: 1.5 }, // lower power makes atmospheric wash softer
              uGlow: { value: 1.2 }   // increased inner glow intensity
            }}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Procedural Satellites */}
        <Satellites />
      </group>
    </group>
  );
}

export default function StarlinkGlobe() {
  return (
    <div className="w-full h-full relative flex items-center justify-center select-none overflow-visible">
      {/* R3F Canvas */}
      <div className="w-full h-full relative">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.8], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          style={{ background: "transparent" }}
        >
          {/* Lighting: Balanced 3-point light system to make the entire globe fully visible in 3D */}
          <ambientLight intensity={1.5} />
          <hemisphereLight skyColor="#6BE7FF" groundColor="#051b33" intensity={2.5} />
          <directionalLight
            position={[-5, 5, 3]}
            intensity={3.5}
            color="#6BE7FF"
          />
          <directionalLight
            position={[5, -5, -3]}
            intensity={2.5}
            color="#0ea5e9" // soft fill light for the back-left side
          />

          <Suspense fallback={null}>
            <GlobeModel />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
