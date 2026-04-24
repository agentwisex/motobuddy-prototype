import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";

const photos = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  emoji: ["🏍️", "🏁", "🌄", "🛣️", "🏖️", "⛰️"][i % 6],
  tint: ["from-brand/40 to-accent/40", "from-info/30 to-success/30", "from-cream to-brand/40", "from-mint to-info/30"][i % 4],
}));

export default function GalleryPage() {
  return (
    <Screen bg="page">
      <Header backHref="/dashboard" title="Gallery" />
      <div className="flex items-center gap-2 px-5 pb-3">
        {["All", "Trips", "Bikes", "Events"].map((t, i) => (
          <button
            key={t}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${i === 0 ? "bg-ink text-white" : "bg-white text-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1 px-1 pb-8">
        {photos.map((p) => (
          <div
            key={p.id}
            className={`aspect-square bg-gradient-to-br flex items-center justify-center text-3xl ${p.tint}`}
          >
            {p.emoji}
          </div>
        ))}
      </div>
    </Screen>
  );
}
