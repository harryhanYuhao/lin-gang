import { clients } from "@/content/site";

/**
 * Duplicated client list rendered as a CSS marquee so the row scrolls
 * continuously across the trust strip. Static export-friendly (no JS).
 */
export function ClientMarquee() {
  const row = [...clients, ...clients];
  return (
    <div className="relative overflow-hidden py-4">
      <div className="flex w-max animate-marquee items-center gap-12">
        {row.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap text-slate-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-sm font-bold text-brand-700">
              {name.charAt(0)}
            </span>
            <span className="text-lg font-semibold tracking-tight">{name}</span>
          </div>
        ))}
      </div>
      {/* Fade edges */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
