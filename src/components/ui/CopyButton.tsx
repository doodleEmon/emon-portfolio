'use client';

import { useClipboard } from '@/hooks/useClipboard';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
    value: string;
    field: string;
    label?: string;
    copiedLabel?: string;
    variant?: 'emerald' | 'cyan';
    className?: string;
}

export function CopyButton({
    value,
    field,
    label = 'Copy',
    copiedLabel = 'Copied',
    variant = 'emerald',
    className = '',
}: CopyButtonProps) {
    const { copied, copy } = useClipboard();
    const isCopied = copied === field;
    const color = variant === 'cyan' ? 'cyan' : 'emerald';

    return (
        <button
            type="button"
            onClick={() => copy(value, field)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 text-xs font-mono-code text-slate-300 border border-white/10 transition-all cursor-pointer hover:bg-${color}-500/20 hover:text-${color}-300 ${className}`}
        >
            {isCopied ? (
                <>
                    <Check className={`w-3.5 h-3.5 text-${color}-400`} />
                    <span>{copiedLabel}</span>
                </>
            ) : (
                <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{label}</span>
                </>
            )}
        </button>
    );
}