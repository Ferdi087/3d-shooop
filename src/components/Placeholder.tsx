import { T } from "@/lib/shop";

// Neutrale Platzhalter-Grafik, solange noch kein Produktbild hinterlegt ist.
export function Placeholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 text-ink/35">
      <svg viewBox="0 0 240 150" className="w-3/5 max-w-[320px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="20" y="52" width="200" height="78" rx="8" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={40 + i * 44} y="34" width="28" height="18" rx="5" />
        ))}
        <circle cx="120" cy="91" r="9" strokeDasharray="3 4" />
      </svg>
      <p className="text-sm">{T.imagePlaceholder}</p>
    </div>
  );
}
