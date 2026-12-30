import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_ITEMS } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { IntroSequence } from './components/ui/IntroSequence';
import { Navbar } from './components/ui/Navbar';
import { Footer } from './components/ui/Footer';
import { FloatingSocialBar } from './components/ui/FloatingSocialBar';
import { CustomCursor } from './components/ui/CustomCursor';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { CybersecuritySection } from './components/sections/CybersecuritySection';
import { AutomationSection } from './components/sections/AutomationSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { LearningSection } from './components/sections/LearningSection';
import { StudyPortalSection } from './components/sections/StudyPortalSection';
import { ContactSection } from './components/sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load the heavy Three.js scene chunk
const CyberSceneCanvas = lazy(() =>
  import('./components/three/CyberSceneCanvas').then((m) => ({
    default: m.CyberSceneCanvas,
  }))
);

const SECTION_IDS = NAV_ITEMS.map((i) => i.id);
const INTRO_STORAGE_KEY = 'ayush-portfolio-intro-seen';

export default function App() {
  const reducedMotion = useReducedMotion();
  const activeSection = useActiveSection(SECTION_IDS);
  const { enabled: audioEnabled, toggle: toggleAudio } = useAmbientAudio();

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return false;
    }
  });

  const scrollProgressRef = useRef(0);
  const introProgressRef = useRef(showIntro ? 0 : 1);

  const handleActivateCore = useCallback(() => {
    introProgressRef.current = 1;
  }, []);

  const handleIntroComplete = useCallback(() => {
    introProgressRef.current = 1;
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    introProgressRef.current = 0;
    setShowIntro(true);
  }, []);

  // Skip intro automatically if user prefers reduced motion
  useEffect(() => {
    if (reducedMotion && showIntro) {
      handleIntroComplete();
    }
  }, [reducedMotion, showIntro, handleIntroComplete]);

  // GSAP ScrollTrigger drives smooth 3D particle morphing across the entire page
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });
    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050608] text-white">
      {/* Skip-to-content accessibility link */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      {/* Interactive 3D Particle Core Canvas */}
      <Suspense fallback={null}>
        <CyberSceneCanvas
          scrollProgressRef={scrollProgressRef}
          introProgressRef={introProgressRef}
          reducedMotion={reducedMotion}
        />
      </Suspense>

      {/* Subtle readability gradient over canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-r from-[#050608]/80 via-[#050608]/35 to-transparent"
      />

      {/* Cinematic Intro Overlay */}
      {showIntro && (
        <IntroSequence
          onActivateCore={handleActivateCore}
          onComplete={handleIntroComplete}
        />
      )}

      {/* Custom luxury cursor (desktop fine pointer only) */}
      <CustomCursor reducedMotion={reducedMotion} />

      {/* Navigation */}
      <Navbar
        activeSection={activeSection}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onReplayIntro={handleReplayIntro}
      />

      {/* Floating 3D Social Media Sidebar (desktop) & Bottom Bar (mobile) */}
      <FloatingSocialBar visible={!showIntro} />

      {/* Main Content */}
      <main
        className={`relative z-10 transition-opacity duration-700 ${
          showIntro ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <HeroSection />
        <AboutSection />
        <CybersecuritySection />
        <AutomationSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <LearningSection />
        <StudyPortalSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
