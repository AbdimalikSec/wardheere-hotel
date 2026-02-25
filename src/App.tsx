import { useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Navigation from './components/Navigation';
import CinematicOverlay from './components/CinematicOverlay';
import HeroSection from './sections/HeroSection';
import RoomsSection from './sections/RoomsSection';
import LocationSection from './sections/LocationSection';
import LobbySection from './sections/LobbySection';
import RooftopSection from './sections/RooftopSection';
import SpaSection from './sections/SpaSection';
import GallerySection from './sections/GallerySection';
import ExperiencesSection from './sections/ExperiencesSection';
import DiningSection from './sections/DiningSection';
import EventsSection from './sections/EventsSection';
import ContactSection from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function App() {
  // Navigation handler
  const handleNavigate = useCallback((section: string) => {
    const element = document.getElementById(section);
    if (element) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: element, offsetY: 0 },
        ease: 'power2.inOut',
      });
    }
  }, []);

  // Global scroll snap for pinned sections
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center:
          (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (allow small buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );

            if (!inPinned) return value; // flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  // Cleanup all ScrollTriggers on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Cinematic Enhancements */}
      <CinematicOverlay />

      {/* Navigation */}
      <Navigation onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="relative">
        <HeroSection onNavigate={handleNavigate} />
        <RoomsSection onNavigate={handleNavigate} />
        <LocationSection onNavigate={handleNavigate} />
        <LobbySection onNavigate={handleNavigate} />
        <SpaSection onNavigate={handleNavigate} />
        <RooftopSection onNavigate={handleNavigate} />
        <GallerySection onNavigate={handleNavigate} />
        <ExperiencesSection onNavigate={handleNavigate} />
        <DiningSection onNavigate={handleNavigate} />
        <EventsSection onNavigate={handleNavigate} />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
