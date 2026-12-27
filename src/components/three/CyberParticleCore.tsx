import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { generateCyberParticleData } from './geometryGenerators';
import { particleFragmentShader, particleVertexShader } from './particleShaders';

interface CyberParticleCoreProps {
  scrollProgressRef: React.MutableRefObject<number>;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  isHovered: boolean;
  onToggleHover: (hovered: boolean) => void;
}

export const CyberParticleCore: React.FC<CyberParticleCoreProps> = ({
  scrollProgressRef,
  introProgressRef,
  reducedMotion,
  isMobile,
  isHovered,
  onToggleHover,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRefA = useRef<THREE.Mesh>(null);
  const ringRefB = useRef<THREE.Mesh>(null);
  const coreWireRef = useRef<THREE.Mesh>(null);

  const mouseTarget = useRef(new THREE.Vector3(0, 0, 1.5));
  const mouseCurrent = useRef(new THREE.Vector3(0, 0, 1.5));
  const mouseActive = useRef(0);
  const currentMorph = useRef(0);
  const pulseRef = useRef(0);
  const { gl, viewport, camera } = useThree();

  const particleCount = isMobile ? 2800 : 7200;

  const { geometry, material } = useMemo(() => {
    const data = generateCyberParticleData(particleCount);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute('aPosTorus', new THREE.BufferAttribute(data.torusPositions, 3));
    geo.setAttribute('aPosShield', new THREE.BufferAttribute(data.shieldPositions, 3));
    geo.setAttribute('aPosLattice', new THREE.BufferAttribute(data.latticePositions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(data.scales, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(data.seeds, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(data.colorMix, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
        uPointSize: { value: isMobile ? 16.5 : 13.5 },
        uMouse3D: { value: new THREE.Vector3(0, 0, 1.5) },
        uMouseActive: { value: 0 },
        uIntro: { value: 0 },
        uPulse: { value: 0 },
        uReducedMotion: { value: reducedMotion ? 1 : 0 },
      },
    });

    return { geometry: geo, material: mat };
  }, [particleCount, gl, isMobile, reducedMotion]);

  // Ambient dust field for depth parallax
  const ambientGeo = useMemo(() => {
    const dustCount = isMobile ? 180 : 420;
    const arr = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      ambientGeo.dispose();
    };
  }, [geometry, material, ambientGeo]);

  useEffect(() => {
    material.uniforms.uReducedMotion.value = reducedMotion ? 1 : 0;
  }, [reducedMotion, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    material.uniforms.uTime.value = t;
    material.uniforms.uIntro.value = THREE.MathUtils.lerp(
      material.uniforms.uIntro.value,
      introProgressRef.current,
      dt * 4.2
    );

    // Smooth scroll morphing
    currentMorph.current = THREE.MathUtils.lerp(
      currentMorph.current,
      scrollProgressRef.current,
      dt * 4.5
    );
    material.uniforms.uMorph.value = currentMorph.current;

    // Interactive cursor tracking in world space
    const px = state.pointer.x * (viewport.width * 0.42);
    const py = state.pointer.y * (viewport.height * 0.42);
    mouseTarget.current.set(px, py, 0.85);
    mouseCurrent.current.lerp(mouseTarget.current, dt * 8.0);
    material.uniforms.uMouse3D.value.copy(mouseCurrent.current);

    const pointerDistFromCenter = Math.hypot(state.pointer.x, state.pointer.y);
    const desiredActive = pointerDistFromCenter < 1.15 ? 1.0 : 0.0;
    mouseActive.current = THREE.MathUtils.lerp(mouseActive.current, desiredActive, dt * 4.0);
    material.uniforms.uMouseActive.value = reducedMotion ? 0.0 : mouseActive.current;

    // Decay particle explosion/reconstruction pulse smoothly back to 0
    pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 0, dt * 3.4);
    material.uniforms.uPulse.value = pulseRef.current;

    // Smooth scroll-driven camera depth & subtle elevation drift
    const baseCamZ = isMobile ? 7.6 : 6.4;
    const scrollCamZ = baseCamZ - Math.sin(currentMorph.current * Math.PI) * 0.75;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, scrollCamZ, dt * 2.8);
    if (!reducedMotion) {
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        (currentMorph.current - 0.3) * -0.45 + state.pointer.y * 0.14,
        dt * 2.4
      );
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        state.pointer.x * 0.22,
        dt * 2.4
      );
    }
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      const speedMult = reducedMotion ? 0.1 : isHovered ? 1.35 : 1.0;
      const baseRotY = t * 0.11 * speedMult;
      const targetX = reducedMotion ? 0 : state.pointer.y * -0.18;
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.28 + baseRotY;

      // Subtle lateral shift as user scrolls so hero text stays airy
      const shiftX =
        isMobile
          ? 0
          : THREE.MathUtils.lerp(0.65, -0.35, Math.min(currentMorph.current * 1.4, 1));
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        shiftX,
        dt * 3.0
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 3.2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        dt * 3.2
      );

      // Gentle scale breathing when hovered
      const sTarget = isHovered && !reducedMotion ? 1.045 : 1.0;
      groupRef.current.scale.lerp(new THREE.Vector3(sTarget, sTarget, sTarget), dt * 4.0);
    }

    if (ringRefA.current && !reducedMotion) {
      ringRefA.current.rotation.z = t * 0.18;
      ringRefA.current.rotation.x = 1.18 + Math.sin(t * 0.4) * 0.08;
    }
    if (ringRefB.current && !reducedMotion) {
      ringRefB.current.rotation.z = -t * 0.14;
      ringRefB.current.rotation.y = t * 0.1;
    }
    if (coreWireRef.current && !reducedMotion) {
      coreWireRef.current.rotation.y = -t * 0.22;
      coreWireRef.current.rotation.x = t * 0.13;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 6]} intensity={1.8} color="#3b82f6" />
      <pointLight position={[-5, -3, 3]} intensity={1.1} color="#38bdf8" />

      {/* Background ambient dust */}
      <points geometry={ambientGeo}>
        <pointsMaterial
          size={0.032}
          color="#93c5fd"
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group
        ref={groupRef}
        onPointerOver={() => onToggleHover(true)}
        onPointerOut={() => onToggleHover(false)}
        onClick={() => {
          if (!reducedMotion) pulseRef.current = 1.0;
        }}
      >
        {/* Invisible raycast hit sphere for responsive hover state */}
        <mesh visible={false}>
          <sphereGeometry args={[2.25, 16, 16]} />
          <meshBasicMaterial />
        </mesh>

        {/* GLSL morphing particle cloud */}
        <points geometry={geometry} material={material} frustumCulled={false} />

        {/* Inner wireframe geometric core */}
        <mesh ref={coreWireRef} scale={0.92}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#1d4ed8"
            emissiveIntensity={isHovered ? 0.9 : 0.45}
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Subtle sleek metallic chrome orbital rings */}
        <mesh ref={ringRefA}>
          <torusGeometry args={[2.25, 0.011, 16, 128]} />
          <meshStandardMaterial
            color="#d4dce8"
            metalness={0.92}
            roughness={0.18}
            emissive="#1d4ed8"
            emissiveIntensity={isHovered ? 0.45 : 0.18}
            transparent
            opacity={0.48}
          />
        </mesh>

        <mesh ref={ringRefB} rotation={[0.9, 0.55, 0]}>
          <torusGeometry args={[2.68, 0.008, 16, 128]} />
          <meshStandardMaterial
            color="#93c5fd"
            metalness={0.88}
            roughness={0.2}
            emissive="#38bdf8"
            emissiveIntensity={0.22}
            transparent
            opacity={0.32}
          />
        </mesh>
      </group>
    </>
  );
};
