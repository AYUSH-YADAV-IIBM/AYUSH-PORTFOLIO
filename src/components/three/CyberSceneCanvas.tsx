import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CyberParticleCore } from './CyberParticleCore';

interface SceneCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  introProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const StaticFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050608]"
  >
    <div className="cyber-grid cyber-grid-fade absolute inset-0 opacity-50" />
    <div className="absolute right-[10%] top-[22%] h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[120px]" />
    <div className="absolute left-[15%] bottom-[15%] h-[340px] w-[340px] rounded-full bg-cyan-500/8 blur-[120px]" />
  </div>
);

export const CyberSceneCanvas: React.FC<SceneCanvasProps> = ({
  scrollProgressRef,
  introProgressRef,
  reducedMotion,
}) => {
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setWebglOk(checkWebGLSupport());
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!webglOk) {
    return <StaticFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticFallback />}>
      <div
        className="fixed inset-0 z-0 h-screen w-full"
        style={{ pointerEvents: 'auto' }}
        aria-hidden="true"
      >
        {/* Subtle depth backdrop gradient behind canvas */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(37,99,235,0.12)_0%,rgba(5,6,8,0.92)_58%,#050608_100%)]" />
        <div className="cyber-grid cyber-grid-fade pointer-events-none absolute inset-0 opacity-35" />

        <Canvas
          camera={{ position: [0, 0, isMobile ? 7.6 : 6.4], fov: 46 }}
          dpr={isMobile ? [1, 1.35] : [1, 1.85]}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setWebglOk(false);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <CyberParticleCore
            scrollProgressRef={scrollProgressRef}
            introProgressRef={introProgressRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            isHovered={isHovered}
            onToggleHover={setIsHovered}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
