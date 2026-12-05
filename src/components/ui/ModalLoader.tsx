interface ModalLoaderProps {
  label: string;
  accent?: 'emerald' | 'cyan';
}

export default function ModalLoader({ label, accent = 'emerald' }: ModalLoaderProps) {
  const accentClasses =
    accent === 'cyan'
      ? 'border-cyan-500/35 text-cyan-300'
      : 'border-emerald-500/35 text-emerald-300';
  const spinnerAccentClasses =
    accent === 'cyan'
      ? 'border-t-cyan-400 border-r-emerald-400'
      : 'border-t-emerald-400 border-r-cyan-400';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        className={`w-full max-w-sm rounded-3xl border bg-[#0b1220] px-8 py-10 text-center shadow-2xl ${accentClasses}`}
      >
        <span
          aria-hidden="true"
          className={`mx-auto mb-5 block size-9 animate-spin rounded-full border-2 border-white/10 motion-reduce:animate-none ${spinnerAccentClasses}`}
        />
        <p className="text-sm font-semibold text-white">{label}</p>
        <p className="mt-2 text-[10px] font-mono-code tracking-[0.2em] text-slate-500">
          PREPARING CONTENT
        </p>
      </div>
    </div>
  );
}
