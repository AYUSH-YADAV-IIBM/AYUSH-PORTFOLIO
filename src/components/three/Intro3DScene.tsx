import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface IntroTimelineState {
  fadeIn: number;      // 0..1 Scene 1 dark entry
  formation: number;   // 0..1 Scene 2 scattered -> geometric core
  shieldMorph: number; // 0..1 Scene 4 core -> cyber shield
  scanWave: number;    // -1.5..1.5 traveling blue light through shield
  warp: number;        // 0..1 Scene 5 camera fly-through & spread
  cameraZ: number;     // dynamic camera depth
  cameraTilt: number;  // subtle orbital pan
}

const introVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFadeIn;
  uniform float uFormation;
  uniform float uShieldMorph;
  uniform float uScanWave;
  uniform float uWarp;
  uniform float uPixelRatio;
  uniform float uPointSize;

  attribute vec3 aCore;
  attribute vec3 aShield;
  attribute float aScale;
  attribute float aSeed;
  attribute float aColorMix;

  varying float vColorMix;
  varying float vAlpha;
  varying float vScanGlow;

  void main() {
    // 1. Scattered darkness -> geometric core
    vec3 pos = mix(position, aCore, smoothstep(0.0, 1.0, uFormation));

    // Gentle swirl during formation
    float swirl = (1.0 - uFormation) * 1.45 * (aSeed - 0.5);
    float cs = cos(swirl);
    float sn = sin(swirl);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

    // 2. Geometric core -> cybersecurity shield
    pos = mix(pos, aShield, smoothstep(0.0, 1.0, uShieldMorph));

    // Subtle organic breathing
    float breath = sin(uTime * 1.2 + aSeed * 6.2831) * 0.035;
    pos += normalize(pos + vec3(0.0001)) * breath;

    // 3. Traveling blue energy scan wave through the shield
    float scanDist = abs(pos.y - uScanWave * 2.2);
    float scanGlow = smoothstep(0.48, 0.0, scanDist) * smoothstep(0.15, 0.85, uShieldMorph);
    pos += normalize(pos + vec3(0.0001)) * scanGlow * 0.09;

    // 4. Scene 5 warp spread outward as camera passes through
    vec3 warpDir = normalize(pos + vec3((aSeed - 0.5) * 0.4, (aColorMix - 0.5) * 0.4, 0.25));
    float warpAmount = smoothstep(0.0, 1.0, uWarp);
    pos += warpDir * warpAmount * (2.6 + aSeed * 3.2);
    pos.z += warpAmount * (1.8 + aSeed * 3.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = uPointSize * aScale * (1.0 + scanGlow * 0.85 + warpAmount * 0.35) * uPixelRatio;
    gl_PointSize = clamp(size * (5.8 / max(-mvPosition.z, 0.8)), 1.0, 30.0);

    vColorMix = aColorMix;
    vScanGlow = scanGlow;
    float fadeOut = 1.0 - smoothstep(0.55, 1.0, warpAmount);
    vAlpha = uFadeIn * fadeOut * (0.48 + 0.52 * smoothstep(0.0, 0.8, uFormation));
  }
`;

const introFragmentShader = /* glsl */ `
  varying float vColorMix;
  varying float vAlpha;
  varying float vScanGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.0, d);
    float hot = smoothstep(0.22, 0.0, d);

    vec3 whiteCol = vec3(0.97, 0.99, 1.0);
    vec3 electricBlue = vec3(0.22, 0.51, 0.98);
    vec3 cyanGlow = vec3(0.25, 0.82, 1.0);

    vec3 col = mix(whiteCol, electricBlue, smoothstep(0.2, 0.82, vColorMix));
    col = mix(col, cyanGlow, smoothstep(0.76, 1.0, vColorMix) * 0.8);
    col = mix(col, cyanGlow + vec3(0.25), vScanGlow * 0.9);
    col = mix(col, vec3(1.0), hot * 0.5);

    gl_FragColor = vec4(col, (soft * 0.82 + hot * 0.25) * vAlpha);
  }
`;

function createIntroGeometries(count: number) {
  let seed = 918273;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const scattered = new Float32Array(count * 3);
  const core = new Float32Array(count * 3);
  const shield = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const seeds = new Float32Array(count);
  const colorMix = new Float32Array(count);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. Scattered deep-space field
    const sr = 2.5 + rand() * 8.5;
    const stheta = rand() * Math.PI * 2;
    const sphi = Math.acos(2 * rand() - 1);
    scattered[i3] = sr * Math.sin(sphi) * Math.cos(stheta);
    scattered[i3 + 1] = sr * Math.sin(sphi) * Math.sin(stheta) * 0.72;
    scattered[i3 + 2] = sr * Math.cos(sphi) - 1.2;

    // 2. Futuristic geometric core (Fibonacci shell + dual orbital rings)
    if (t < 0.65) {
      const u = i / Math.floor(count * 0.65);
      const y = 1 - u * 2;
      const rY = Math.sqrt(Math.max(0, 1 - y * y));
      const th = goldenAngle * i;
      const radius = 1.55 + Math.sin(y * 10.0) * 0.08 + (rand() - 0.5) * 0.06;
      core[i3] = Math.cos(th) * rY * radius;
      core[i3 + 1] = y * radius;
      core[i3 + 2] = Math.sin(th) * rY * radius;
    } else if (t < 0.84) {
      // Inner octahedral crystal density
      const rx = rand() * 2 - 1;
      const ry = rand() * 2 - 1;
      const rz = rand() * 2 - 1;
      const manhattan = Math.abs(rx) + Math.abs(ry) + Math.abs(rz) + 0.001;
      const s = (0.68 + rand() * 0.25) / manhattan;
      core[i3] = rx * s * 1.1;
      core[i3 + 1] = ry * s * 1.1;
      core[i3 + 2] = rz * s * 1.1;
    } else {
      const ang = rand() * Math.PI * 2;
      const rr = 2.15 + (rand() - 0.5) * 0.14;
      const tilt = t < 0.92 ? 0.55 : -0.55;
      const x = Math.cos(ang) * rr;
      const z = Math.sin(ang) * rr;
      const y = (rand() - 0.5) * 0.04;
      core[i3] = x;
      core[i3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt);
      core[i3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt);
    }

    // 3. Cybersecurity digital shield silhouette + glowing halo
    if (rand() < 0.78) {
      const sy = rand() * 2 - 1; // -1 tip to +1 top
      const widthProfile =
        sy >= 0.35
          ? 1.5 - Math.pow((sy - 0.35) / 0.65, 2) * 0.26
          : 1.5 * Math.pow((sy + 1.0) / 1.35, 0.72);
      const side = rand() * 2 - 1;
      const isBorder = rand() < 0.42;
      const sx = isBorder ? Math.sign(side || 1) * widthProfile * (0.94 + rand() * 0.06) : side * widthProfile;
      const zCurve = Math.cos(sx * 0.7) * 0.42 + (rand() - 0.5) * 0.14;
      shield[i3] = sx * 1.08;
      shield[i3 + 1] = sy * 1.72;
      shield[i3 + 2] = zCurve;
    } else {
      const ang = rand() * Math.PI * 2;
      const rr = 2.38 + (rand() - 0.5) * 0.1;
      shield[i3] = Math.cos(ang) * rr;
      shield[i3 + 1] = Math.sin(ang) * rr * 0.94;
      shield[i3 + 2] = -0.35 + (rand() - 0.5) * 0.3;
    }

    scales[i] = 0.6 + Math.pow(rand(), 2.1) * 1.4;
    seeds[i] = rand();
    colorMix[i] = rand();
  }

  return { scattered, core, shield, scales, seeds, colorMix };
}

interface CoreInnerProps {
  timelineRef: React.MutableRefObject<IntroTimelineState>;
  isMobile: boolean;
}

const IntroCoreInner: React.FC<CoreInnerProps> = ({ timelineRef, isMobile }) => {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { gl, camera } = useThree();

  const count = isMobile ? 2800 : 6800;

  const { geometry, material } = useMemo(() => {
    const data = createIntroGeometries(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.scattered, 3));
    geo.setAttribute('aCore', new THREE.BufferAttribute(data.core, 3));
    geo.setAttribute('aShield', new THREE.BufferAttribute(data.shield, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(data.scales, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(data.seeds, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(data.colorMix, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: introVertexShader,
      fragmentShader: introFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFadeIn: { value: 0 },
        uFormation: { value: 0 },
        uShieldMorph: { value: 0 },
        uScanWave: { value: -1.6 },
        uWarp: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uPointSize: { value: isMobile ? 16 : 13.5 },
      },
    });

    return { geometry: geo, material: mat };
  }, [count, gl, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const s = timelineRef.current;

    material.uniforms.uTime.value = t;
    material.uniforms.uFadeIn.value = s.fadeIn;
    material.uniforms.uFormation.value = s.formation;
    material.uniforms.uShieldMorph.value = s.shieldMorph;
    material.uniforms.uScanWave.value = s.scanWave;
    material.uniforms.uWarp.value = s.warp;

    // Cinematic camera dolly & subtle sway
    camera.position.z = isMobile ? s.cameraZ + 1.35 : s.cameraZ;
    camera.position.x = Math.sin(t * 0.45) * 0.22 * (1 - s.warp) + s.cameraTilt;
    camera.position.y = Math.cos(t * 0.35) * 0.14 * (1 - s.warp);
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.16 * (1 - s.shieldMorph * 0.55) + s.shieldMorph * Math.sin(t * 0.7) * 0.12;
      groupRef.current.rotation.x = Math.sin(t * 0.28) * 0.08 * (1 - s.shieldMorph * 0.6);
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.26;
      wireRef.current.rotation.x = t * 0.15;
      const wMat = wireRef.current.material as THREE.MeshStandardMaterial;
      wMat.opacity = 0.24 * s.formation * (1 - s.warp * 0.95);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.28;
      const rMat = ringARef.current.material as THREE.MeshBasicMaterial;
      rMat.opacity = 0.28 * s.formation * (1 - s.warp);
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.22;
      const rMat = ringBRef.current.material as THREE.MeshBasicMaterial;
      rMat.opacity = 0.18 * s.formation * (1 - s.warp);
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 6]} intensity={2.2} color="#3b82f6" />
      <pointLight position={[-4, -3, 4]} intensity={1.4} color="#38bdf8" />

      <group ref={groupRef}>
        <points geometry={geometry} material={material} frustumCulled={false} />

        <mesh ref={wireRef} scale={0.95}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#1d4ed8"
            emissiveIntensity={0.85}
            wireframe
            transparent
            opacity={0}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[1.18, 0.2, 0]}>
          <torusGeometry args={[2.18, 0.008, 12, 120]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0} />
        </mesh>

        <mesh ref={ringBRef} rotation={[0.72, -0.58, 0]}>
          <torusGeometry args={[2.58, 0.006, 12, 120]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0} />
        </mesh>
      </group>
    </>
  );
};

interface Intro3DSceneProps {
  timelineRef: React.MutableRefObject<IntroTimelineState>;
  isMobile: boolean;
}

export const Intro3DScene: React.FC<Intro3DSceneProps> = ({ timelineRef, isMobile }) => {
  return (
    <Canvas
      camera={{ position: [0, 0, isMobile ? 8.2 : 6.9], fov: 45 }}
      dpr={isMobile ? [1, 1.35] : [1, 1.85]}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <IntroCoreInner timelineRef={timelineRef} isMobile={isMobile} />
    </Canvas>
  );
};
