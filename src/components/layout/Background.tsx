'use client';

import { useEffect, useState } from 'react';

/** Cursor spotlight, grid and glowing orbs. */
export default function Background() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <>
            {/* Ambient Dynamic Cursor Spotlight */}
            <div
                className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
                style={{
                    background: `radial-gradient(620px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.075), rgba(6, 182, 212, 0.035) 40%, transparent 75%)`
                }}
            />

            {/* Ambient Animated Background Mesh Orbs & Subtle Grid */}
            <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0" />
            <div className="fixed top-[-12%] left-[-8%] size-115 rounded-full bg-emerald-500/10 blur-[130px] animate-pulse-glow pointer-events-none z-0" />
            <div
                className="fixed bottom-[-15%] right-[-8%] size-130 rounded-full bg-cyan-500/10 blur-[140px] animate-pulse-glow pointer-events-none z-0"
                style={{ animationDelay: '3s' }}
            />
        </>
    );
}
