import { useState } from 'react';

export function useClipboard(resetAfter = 2200) {
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const copy = async (text: string, field: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedField(field);
            setTimeout(() => setCopiedField(null), resetAfter);
        } catch {
            // Clipboard unavailable (e.g. non-HTTPS): don't claim success.
        }
    };

    return { copiedField, copy };
}
