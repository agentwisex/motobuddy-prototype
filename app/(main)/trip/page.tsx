import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import { Route, Clock, Gauge, ChevronRight } from "lucide-react";

const trips = [
  { id: 1, from: "Dhanmondi", to: "Cox's Bazar", km: 412, hours: "7h 22m", date: "Today", emoji: "🏖️" },
  { id: 2, from: "Home", to: "Gazipur", km: 38, hours: "1h 15m", date: "Yesterday", emoji: "🌳" },
  { id: 3, from: "Dhanmondi", to: "Sylhet", km: 248, hours: "5h 05m", date: "2 days ago", emoji: "⛰️" },
  { id: 4, from: "Home", to: "Savar", km: 22, hours: "42m", date: "1 week ago", emoji: "🛣️" },
];

export default function TripPage() {
  return (
    <Screen bg="page">
      <Header backHref="/dashboard" title="Trip History" />
      <div className="px-5">
        <Card className="bg-ink text-white">
          <p className="text-xs font-medium text-white/60">This month</p>
          <p className="mt-1 text-3xl font-bold">720 km</p>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            <MiniStat icon={<Route className="h-3 w-3" />} label="Trips" value="8" />
            <MiniStat icon={<Clock className="h-3 w-3" />} label="Hours" value="14" />
            <MiniStat icon={<Gauge className="h-3 w-3" />} label="Avg" value="51 km/h" />
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-2 px-5 pt-4 pb-8">
        <p className="text-xs font-semibold uppercase text-muted">Recent trips</p>
        {trips.map((t) => (
          <Card key={t.id} className="flex items-center gap-3 !p-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand/20 text-2xl">{t.emoji}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink truncate">{t.from} → {t.to}</p>
              <p className="text-xs text-muted">{t.km} km · {t.hours} · {t.date}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted" />
          </Card>
        ))}
      </div>
    </Screen>
  );
}

function MiniStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 text-white/50">{icon}<span className="text-[10px] uppercase">{label}</span></div>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}
