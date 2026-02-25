import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperiencesSectionProps {
    onNavigate: (section: string) => void;
}

const testimonials = [
    {
        text: "Great hotel, the best in Mogadishu",
        author: "Khadar iiniyo channal",
        role: "Local Guide",
        initial: "K"
    },
    {
        text: "Exquisite service and a stunning view. Truly a boutique experience.",
        author: "Sarah J.",
        role: "Luxury Traveler",
        initial: "S"
    }
];

export default function ExperiencesSection({ onNavigate }: ExperiencesSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLImageElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const testimonialRef = useRef<HTMLDivElement>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const bg = bgRef.current;
        const content = contentRef.current;

        if (!section || !bg || !content) return;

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
                    { scale: 1.15, opacity: 0.7 },
                    { scale: 1, opacity: 1, ease: 'none' },
                    0
                )
                .fromTo(
                    content,
                    { y: '20vh', opacity: 0 },
                    { y: 0, opacity: 1, ease: 'power2.out' },
                    0
                );

            // EXIT
            scrollTl
                .fromTo(
                    content,
                    { y: 0, opacity: 1 },
                    { y: '-20vh', opacity: 0, ease: 'power2.in' },
                    0.7
                )
                .fromTo(
                    bg,
                    { scale: 1, opacity: 1 },
                    { scale: 1.05, opacity: 0.6, ease: 'none' },
                    0.7
                );
        }, section);

        return () => ctx.revert();
    }, []);

    // Cycle testimonials
    useEffect(() => {
        const timer = setInterval(() => {
            if (testimonialRef.current) {
                gsap.to(testimonialRef.current, {
                    opacity: 0,
                    y: -10,
                    duration: 0.5,
                    onComplete: () => {
                        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
                        gsap.to(testimonialRef.current, {
                            opacity: 1,
                            y: 0,
                            duration: 0.5,
                            delay: 0.1
                        });
                    }
                });
            }
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const current = testimonials[currentIndex];

    return (
        <section
            ref={sectionRef}
            id="experiences"
            className="section-pinned z-60"
        >
            {/* Background Image */}
            <img
                ref={bgRef}
                src="/guest_lounge_detail.jpg"
                alt="Guest Experience"
                className="bg-full"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#0B0F17]/60" />

            {/* Content */}
            <div
                ref={contentRef}
                className="absolute inset-0 flex items-center justify-center px-4"
            >
                <div className="max-w-4xl text-center">
                    <Quote size={48} className="text-[#D4A14C] mx-auto mb-8 opacity-50" />

                    <div ref={testimonialRef}>
                        <h2 className="heading-display text-[clamp(24px,6vw,56px)] text-[#F7F7F5] mb-8 leading-tight h-[3em] flex items-center justify-center">
                            "{current.text}"
                        </h2>
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-full overflow-hidden mb-4 border border-[#D4A14C]">
                                <div className="w-full h-full bg-[#D4A14C]/20 flex items-center justify-center text-[#D4A14C] font-bold">
                                    {current.initial}
                                </div>
                            </div>
                            <span className="text-[#F7F7F5] font-semibold text-lg">{current.author}</span>
                            <span className="text-[#B8B2AA] text-micro mt-1 uppercase tracking-[0.2em]">{current.role}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => onNavigate('contact')}
                        className="btn-gold mt-12 px-10"
                    >
                        Read All Reviews
                    </button>
                </div>
            </div>
        </section>
    );
}
