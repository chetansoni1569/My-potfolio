import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollIndicator from './components/ScrollIndicator';
import MinimalMagicalBackground from './components/MinimalMagicalBackground';
import SoundToggle from './components/SoundToggle';
import SwordSlashTransition from './components/SwordSlashTransition';

const Hero = lazy(() => import('./sections/Hero'));
const About = lazy(() => import('./sections/About'));
const Education = lazy(() => import('./sections/Education'));
const Skills = lazy(() => import('./sections/Skills'));
const Projects = lazy(() => import('./sections/Projects'));
const Achievements = lazy(() => import('./sections/Achievements'));
const Certifications = lazy(() => import('./sections/Certifications'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-primary-bg">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {!isLoading && (
        <>
          {!isMobile && <CustomCursor />}
          <ScrollIndicator />
          <SoundToggle />

          {/* Minimal Dark Magical Fantasy Background */}
          <MinimalMagicalBackground />

          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-screen">
                <div className="text-magical-glow animate-pulse font-cinzel text-xl">Loading...</div>
              </div>
            }
          >
            <main className="relative z-10">
              <Hero />
              <About />
              <Education />
              <SwordSlashTransition />
              <Skills />
              <Projects />
              <SwordSlashTransition />
              <Achievements />
              <Certifications />
              <Contact />
              <Footer />
            </main>
          </Suspense>
        </>
      )}
    </div>
  );
}

export default App;
