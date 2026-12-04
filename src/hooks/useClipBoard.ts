'use client';

import { useState, useCallback } from 'react';

export function useClipboard(resetMs = 2200) {
    const [copied, setCopied] = useState<string | null>(null);

    const copy = useCallback(
        (text: string, field: string) => {
            navigator.clipboard?.writeText(text);
            setCopied(field);
            setTimeout(() => setCopied(null), resetMs);
        },
        [resetMs]
    );

    return { copied, copy };
}