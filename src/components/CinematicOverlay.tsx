import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CinematicOverlay() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const [scrollPercent, setScrollPercent] = useState(0);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.6,
                ease: 'power3.out',
            });
        };

        const handleScroll = () => {
            const scrolled = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / height) * 100;
            setScrollPercent(progress);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <>
            {/* Custom Cursor */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-8 h-8 border border-[#D4A14C] rounded-full pointer-events-none z-[9999] hidden lg:block -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            />

            {/* Scroll Progress Indicator (Vertical Line) */}
            <div className="fixed right-6 lg:right-12 top-1/2 -translate-y-1/2 h-32 w-px bg-[#F7F7F5]/20 z-[1000] hidden sm:block">
                <div
                    className="w-full bg-[#D4A14C] transition-all duration-100 ease-out"
                    style={{ height: `${scrollPercent}%` }}
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-[#B8B2AA] font-medium tracking-widest">
                    {Math.round(scrollPercent).toString().padStart(2, '0')}
                </span>
            </div>
        </>
    );
}
