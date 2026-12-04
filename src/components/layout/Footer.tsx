export function Footer() {
    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#05080e]/90">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-white">Md Jannatul Ferdous (Emon)</span>
                    <span>•</span>
                    <span>Full-Stack Software Engineer</span>
                </div>
                <div className="font-mono-code text-slate-500">
                    Crafted with Next.js Architecture & Tailwind CSS • Dhaka, Bangladesh
                </div>
            </div>
        </footer>
    );
}