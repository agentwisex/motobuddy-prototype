import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import { helmets } from "@/lib/mock-data/helmets";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

export default function RecyclePage() {
  return (
    <Screen bg="mint" showBottomNav>
      <Header
        backHref="/dashboard"
        title="Moto Recycle"
        right={
          <Link href="/recycle/new" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
            <Plus className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        }
      />

      <div className="px-5 py-2">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm">
            <Search className="h-4 w-4 text-muted" />
            <span className="text-sm text-muted">Search helmets, bike parts…</span>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm">
            <SlidersHorizontal className="h-5 w-5 text-ink" />
          </button>
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {["All", "Universal", "Specialized", "Helmets", "Parts"].map((t, i) => (
            <button
              key={t}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold ${i === 0 ? "bg-ink text-white" : "bg-white text-ink"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 pb-6">
        {helmets.map((h, i) => (
          <Link
            key={h.id}
            href={`/recycle/${h.id}`}
            className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
          >
            <div className={`flex h-32 items-center justify-center bg-gradient-to-br ${i % 2 === 0 ? "from-brand/30 to-brand" : "from-accent/30 to-accent/60"}`}>
              <span className="text-5xl">🪖</span>
            </div>
            <div className="p-3">
              <p className="truncate text-sm font-semibold text-ink">{h.title}</p>
              <p className="mt-0.5 text-xs text-muted">{h.brand} · {h.conditionLabel}</p>
              <p className="mt-1.5 text-base font-bold text-ink">৳{h.priceTaka.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </Screen>
  );
}
