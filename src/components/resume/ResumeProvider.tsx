'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import ModalLoader from '@/components/ui/ModalLoader';

const ResumeModal = dynamic(() => import('./ResumeModal'), {
    loading: () => <ModalLoader label="Loading resume summary..." accent="cyan" />,
});

const ResumeContext = createContext<{ openResume: () => void } | null>(null);

export function useResume() {
    const context = useContext(ResumeContext);
    if (!context) throw new Error('useResume must be used inside <ResumeProvider>');
    return context;
}

export default function ResumeProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const openResume = useCallback(() => setOpen(true), []);
    const closeResume = useCallback(() => setOpen(false), []);

    return (
        <ResumeContext.Provider value={{ openResume }}>
            {children}
            {open && <ResumeModal onClose={closeResume} />}
        </ResumeContext.Provider>
    );
}
