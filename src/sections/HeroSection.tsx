import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const card = cardRef.current;
    const cta = ctaRef.current;

    if (!section || !bg || !headline || !card || !cta) return;

    const ctx = gsap.context(() => {
      // Initial state - hidden
      gsap.set([bg, headline, card, cta], { opacity: 0 });
      gsap.set(bg, { scale: 1.06 });
      gsap.set(headline, { y: 24 });
      gsap.set(card, { y: 18 });
      gsap.set(cta, { scale: 0.96 });

      // Auto-play entrance animation
      const entranceTl = gsap.timeline({ delay: 0.3 });

      entranceTl
        .to(bg, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
        })
        .to(
          headline,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.6'
        )
        .to(
          card,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.45'
        )
        .to(
          cta,
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'power2.out',
          },
          '-=0.3'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.to([bg, headline, card, cta], {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
            });
          },
        },
      });

      // Phase 1 (0-70%): Hold at settle state
      // Phase 2 (70-100%): Exit
      scrollTl
        .fromTo(
          headline,
          { y: 0, opacity: 1 },
          { y: '-22vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          card,
          { y: 0, opacity: 1 },
          { y: '18vh', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .fromTo(
          bg,
          { scale: 1 },
          { scale: 1.04, ease: 'none' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/hero_night_street.jpg"
        alt="Wardheere Hotel"
        className="bg-full"
      />

      {/* Gradient Overlay */}
      <div className="gradient-overlay" />

      {/* Headline */}
      <h1
        ref={headlineRef}
        className="heading-display absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 text-[clamp(40px,7vw,120px)] text-[#F7F7F5] text-center whitespace-nowrap z-10"
      >
        STAY IN THE CITY
      </h1>

      {/* Info Card */}
      <div
        ref={cardRef}
        className="info-card absolute left-1/2 bottom-[3vh] sm:bottom-[6vh] -translate-x-1/2 w-[min(920px,94vw)] z-20"
      >
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
            {/* Left Column */}
            <div className="flex-1">
              <h2 className="text-[#F7F7F5] text-lg sm:text-xl lg:text-2xl font-semibold mb-1 sm:mb-2">
                Wardheere Hotel
              </h2>
              <p className="text-[#B8B2AA] text-xs sm:text-sm lg:text-base">
                Boutique stays in the center of everything.
              </p>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-16 bg-[rgba(247,247,245,0.2)]" />

            {/* Right Column */}
            <div className="flex-1 lg:text-right">
              <span className="text-micro text-[#B8B2AA] block mb-1 sm:mb-2">
                ARRIVAL / NIGHTS
              </span>
              <div className="flex lg:justify-end items-center gap-3 sm:gap-4">
                <div className="text-[#F7F7F5] text-xs sm:text-sm">
                  <span className="text-[#B8B2AA]">Check-in:</span> Today
                </div>
                <div className="text-[#F7F7F5] text-xs sm:text-sm">
                  <span className="text-[#B8B2AA]">Nights:</span> 2
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              ref={ctaRef}
              onClick={() => onNavigate('contact')}
              className="btn-gold whitespace-nowrap text-xs sm:text-sm py-3 sm:py-3.5 px-5 sm:px-7"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
