import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Resume } from './components/Resume';
import { SkillsEnhanced } from './components/SkillsEnhanced';
import { ProjectsEnhanced } from './components/ProjectsEnhanced';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { SEOHead } from './components/SEOHead';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide default cursor on desktop
    document.body.style.cursor = 'none';
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      <SEOHead />
      <CustomCursor />
      
      {isLoading && <LoadingScreen />}
      
      <div className="min-h-screen bg-neutral-950">
        <Navbar />
        <Hero />
        <Stats />
        <About />
        <Resume />
        <SkillsEnhanced />
        <ProjectsEnhanced />
        <Education />
        <Contact />
        <CTASection />
        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}
