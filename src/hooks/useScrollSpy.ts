import { useEffect, useState } from 'react';

/** Tracks which section is in view. `ids` must be a stable reference. */
export function useScrollSpy(ids: readonly string[], offset = 220) {
    const [activeId, setActiveId] = useState(ids[0]);

    useEffect(() => {
        const handleScroll = () => {
            const position = window.scrollY + offset;
            const current = ids.reduce<string | undefined>((currentId, id) => {
                const el = document.getElementById(id);
                if (!el) return currentId;

                const top = el.getBoundingClientRect().top + window.scrollY;
                return top <= position ? id : currentId;
            }, undefined);

            setActiveId(current ?? ids[0]);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [ids, offset]);

    return [activeId, setActiveId] as const;
}