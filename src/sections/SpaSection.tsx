import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SpaSectionProps {
    onNavigate: (section: string) => void;
}

export default function SpaSection({ onNavigate }: SpaSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLImageElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const bg = bgRef.current;
        const headline = headlineRef.current;
        const card = cardRef.current;

        if (!section || !bg || !headline || !card) return;

        const ctx = gsap.context(() => {
            const scrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: '+=130%',
                    pin: true,
                    scrub: 0.6,
                },
            });

            // ENTRANCE (0-30%)
            scrollTl
                .fromTo(
                    bg,
                    { scale: 1.1, opacity: 0.8 },
                    { scale: 1, opacity: 1, ease: 'none' },
                    0
                )
                .fromTo(
                    headline,
                    { y: '22vh', opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power2.out' },
                    0
                )
                .fromTo(
                    card,
                    { y: '18vh', opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power2.out' },
                    0.08
                );

            // EXIT (70-100%)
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
                    { y: '16vh', opacity: 0, ease: 'power2.in' },
                    0.72
                )
                .fromTo(
                    bg,
                    { scale: 1, opacity: 1 },
                    { scale: 1.05, opacity: 0.7, ease: 'none' },
                    0.7
                );
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="spa"
            className="section-pinned z-45"
        >
            {/* Background Image */}
            <img
                ref={bgRef}
                src="/spa_wellness.jpg"
                alt="Wellness & Spa"
                className="bg-full"
            />

            {/* Gradient Overlay */}
            <div className="gradient-overlay" />

            {/* Headline */}
            <h2
                ref={headlineRef}
                className="heading-display absolute left-1/2 top-[48%] sm:top-[52%] -translate-x-1/2 -translate-y-1/2 text-[clamp(28px,11vw,110px)] text-[#F7F7F5] text-center z-10 px-4 w-full"
            >
                THE SANCTUARY
            </h2>

            {/* Info Card */}
            <div
                ref={cardRef}
                className="info-card absolute left-1/2 bottom-[3vh] sm:bottom-[6vh] -translate-x-1/2 w-[min(920px,94vw)] z-20"
            >
                <div className="p-4 sm:p-6 lg:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
                        {/* Left Column */}
                        <div className="flex-1">
                            <h3 className="text-[#F7F7F5] text-lg sm:text-xl lg:text-2xl font-semibold mb-1 sm:mb-2">
                                Wellness & Spa
                            </h3>
                            <p className="text-[#B8B2AA] text-xs sm:text-sm lg:text-base">
                                Escape the city noise in our steam rooms and massage suites.
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="hidden lg:block w-px h-16 bg-[rgba(247,247,245,0.2)]" />

                        {/* Right Column */}
                        <div className="flex-1 lg:text-right">
                            <span className="text-micro text-[#B8B2AA] block mb-1 sm:mb-2">
                                TREATMENTS
                            </span>
                            <p className="text-[#F7F7F5] text-xs sm:text-sm lg:text-base">
                                Open Daily: 9 AM – 9 PM
                            </p>
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => onNavigate('contact')}
                            className="btn-gold whitespace-nowrap text-xs sm:text-sm py-3 sm:py-3.5 px-5 sm:px-7"
                        >
                            Book a Session
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
