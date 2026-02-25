import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface EventsSectionProps {
    onNavigate: (section: string) => void;
}

export default function EventsSection({ onNavigate }: EventsSectionProps) {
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

            // ENTRANCE
            scrollTl
                .fromTo(
                    bg,
                    { scale: 1.05, opacity: 0.8 },
                    { scale: 1, opacity: 1, ease: 'none' },
                    0
                )
                .fromTo(
                    headline,
                    { y: '20vh', opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power2.out' },
                    0
                )
                .fromTo(
                    card,
                    { y: '16vh', opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power2.out' },
                    0.08
                );

            // EXIT
            scrollTl
                .fromTo(
                    headline,
                    { y: 0, opacity: 1 },
                    { y: '-20vh', opacity: 0, ease: 'power2.in' },
                    0.7
                )
                .fromTo(
                    card,
                    { y: 0, opacity: 1 },
                    { y: '14vh', opacity: 0, ease: 'power2.in' },
                    0.72
                )
                .fromTo(
                    bg,
                    { scale: 1, opacity: 1 },
                    { scale: 1.04, opacity: 0.75, ease: 'none' },
                    0.7
                );
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="events"
            className="section-pinned z-65"
        >
            {/* Background Image */}
            <img
                ref={bgRef}
                src="/events_hall.jpg"
                alt="Events & Meetings"
                className="bg-full"
            />

            {/* Gradient Overlay */}
            <div className="gradient-overlay" />

            {/* Headline */}
            <h2
                ref={headlineRef}
                className="heading-display absolute left-1/2 top-[48%] sm:top-[52%] -translate-x-1/2 -translate-y-1/2 text-[clamp(24px,10vw,90px)] text-[#F7F7F5] text-center z-10 px-4 w-full"
            >
                CELEBRATE & CONNECT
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
                                Private Events
                            </h3>
                            <p className="text-[#B8B2AA] text-xs sm:text-sm lg:text-base">
                                From sophisticated weddings to high-level corporate meetings and private celebrations, our iconic spaces provide the perfect backdrop for your most important milestones.
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="hidden lg:block w-px h-16 bg-[rgba(247,247,245,0.2)]" />

                        {/* Right Column */}
                        <div className="flex-1 lg:text-right">
                            <span className="text-micro text-[#B8B2AA] block mb-1 sm:mb-2">
                                CAPACITY
                            </span>
                            <p className="text-[#F7F7F5] text-xs sm:text-sm lg:text-base">
                                Up to 250 Guests
                            </p>
                        </div>

                        {/* CTA Button */}
                        <button
                            onClick={() => onNavigate('contact')}
                            className="btn-gold whitespace-nowrap text-xs sm:text-sm py-3 sm:py-3.5 px-5 sm:px-7"
                        >
                            Inquire Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
