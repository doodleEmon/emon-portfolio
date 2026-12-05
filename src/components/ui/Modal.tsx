'use client';

import type { ReactNode } from 'react';
import { useEscapeKey } from '@/hooks/useEscapeKey';

interface ModalProps {
  onClose: () => void;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export default function Modal({ onClose, ariaLabel, className = '', children }: ModalProps) {
  useEscapeKey(onClose);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl bg-[#0b1220] border shadow-2xl overflow-hidden my-8 ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
