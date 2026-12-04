'use client';

import { useEffect, useState } from 'react';

export function useScrollSpy(sections: string[], offset = 220) {
    const [active, setActive] = useState(sections[0]);

    useEffect(() => {
        const handler = () => {
            const scroll = window.scrollY + offset;
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scroll && el.offsetTop + el.offsetHeight > scroll) {
                    setActive(id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handler, { passive: true });
        
        return () => window.removeEventListener('scroll', handler);
    }, [sections, offset]);

    return [active, setActive] as const;
}