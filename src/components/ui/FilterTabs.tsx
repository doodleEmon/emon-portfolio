'use client';

interface FilterTabsProps<T extends string> {
    options: readonly T[];
    active: T;
    onChange: (value: T) => void;
}

export function FilterTabs<T extends string>({ options, active, onChange }: FilterTabsProps<T>) {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map((option) => {
                const isActive = active === option;
                return (
                    <button
                        key={option}
                        onClick={() => onChange(option)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${isActive
                                ? 'bg-linear-to-r from-emerald-500 to-cyan-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20'
                                : 'bg-[#0c1322] text-slate-300 hover:text-white border border-white/10 hover:border-white/25'
                            }`}
                    >
                        {option}
                    </button>
                );
            })}
        </div>
    );
}