'use client';

import type { ReactNode } from 'react';
import { useResume } from './ResumeProvider';

export default function ResumeButton({ className, children }: { className?: string; children: ReactNode }) {
  const { openResume } = useResume();
  return (
    <button type="button" onClick={openResume} className={className}>
      {children}
    </button>
  );
}
