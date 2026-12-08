import { TICKER_ITEMS } from "@/lib/data";

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-medium">{t}</span>
          <span className="h-2 w-2 rotate-45 bg-[var(--ink)]/60" />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <div className="ticker overflow-hidden bg-[var(--saffron)] py-2 text-[var(--ink)]" aria-label="উৎসব ঘোষণা">
      <div className="ticker-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
