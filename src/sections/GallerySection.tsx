import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
    onNavigate: (section: string) => void;
}

export default function GallerySection({ onNavigate }: GallerySectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const headline = headlineRef.current;
        const gridChunks = gridRef.current?.children;

        if (!section || !headline || !gridChunks) return;

        const ctx = gsap.context(() => {
            const scrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: '+=150%',
                    pin: true,
                    scrub: 1,
                },
            });

            // ENTRANCE & INITIAL MOVEMENT
            scrollTl
                .fromTo(
                    headline,
                    { opacity: 0, y: 50 },
                    { opacity: 1, y: 0, duration: 0.5 },
                    0
                )
                .fromTo(
                    gridChunks[0],
                    { x: '-10%', y: '10%', scale: 0.9 },
                    { x: '5%', y: '-5%', scale: 1, duration: 1 },
                    0
                )
                .fromTo(
                    gridChunks[1],
                    { x: '15%', y: '20%', scale: 0.8 },
                    { x: '-5%', y: '-10%', scale: 1.1, duration: 1 },
                    0
                )
                .fromTo(
                    gridChunks[2],
                    { x: '-20%', y: '-15%', scale: 1.2 },
                    { x: '10%', y: '5%', scale: 1, duration: 1 },
                    0
                );

            // EXIT
            scrollTl
                .to(headline, { opacity: 0, y: -30, duration: 0.3 }, 0.8)
                .to(gridChunks, { opacity: 0, scale: 0.8, stagger: 0.05, duration: 0.3 }, 0.8);
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="gallery"
            className="section-pinned z-55 bg-[#0B0F17] overflow-hidden"
        >
            {/* Title */}
            <h2
                ref={headlineRef}
                className="heading-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(32px,12vw,140px)] text-[#F7F7F5] text-center z-10 opacity-20 pointer-events-none whitespace-nowrap"
            >
                A GLIMPSE INSIDE
            </h2>

            {/* Floating Image Grid */}
            <div ref={gridRef} className="absolute inset-0 z-0">
                {/* Image 1 */}
                <div className="absolute top-[10%] left-[5%] w-[40vw] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                    <img src="/interior_design_1.jpg" alt="Gallery 1" className="w-full h-full object-cover" />
                </div>
                {/* Image 2 */}
                <div className="absolute bottom-[15%] right-[10%] w-[35vw] aspect-square rounded-2xl overflow-hidden shadow-2xl">
                    <img src="/interior_design_2.jpg" alt="Gallery 2" className="w-full h-full object-cover" />
                </div>
                {/* Image 3 */}
                <div className="absolute top-[20%] right-[20%] w-[25vw] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                    <img src="/interior_design_3.jpg" alt="Gallery 3" className="w-full h-full object-cover" />
                </div>
            </div>

            {/* View More Button */}
            <div className="absolute bottom-[8vh] left-1/2 -translate-x-1/2 z-20">
                <button
                    onClick={() => onNavigate('contact')}
                    className="btn-gold px-12"
                >
                    Explore Full Gallery
                </button>
            </div>
        </section>
    );
}
