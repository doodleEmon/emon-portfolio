'use client';

import { useMousePosition } from '@/hooks/useMousePosition';

export function AmbientBackground() {
    const mousePos = useMousePosition();

    return (
        <>
            <div
                className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
                style={{
                    background: `radial-gradient(620px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.075), rgba(6, 182, 212, 0.035) 40%, transparent 75%)`,
                }}
            />
            <div className="fixed inset-0 bg-grid-pattern pointer-events-none z-0" />
            <div className="fixed top-[-12%] left-[-8%] w-115 h-115 rounded-full bg-emerald-500/10 blur-[130px] animate-pulse-glow pointer-events-none z-0" />
            <div
                className="fixed bottom-[-15%] right-[-8%] w-115 h-115 rounded-full bg-cyan-500/10 blur-[140px] animate-pulse-glow pointer-events-none z-0"
                style={{ animationDelay: '3s' }}
            />
        </>
    );
}