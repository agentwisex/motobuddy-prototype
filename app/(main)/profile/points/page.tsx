import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import { Star, TrendingUp, Gift, Users } from "lucide-react";

const history = [
  { id: 1, title: "Daily check-in", pts: 10, when: "Today", icon: Star },
  { id: 2, title: "Helped a rider", pts: 40, when: "Yesterday", icon: Users },
  { id: 3, title: "Redeemed helmet discount", pts: -300, when: "3 days ago", icon: Gift },
  { id: 4, title: "Posted experience", pts: 20, when: "1 week ago", icon: TrendingUp },
  { id: 5, title: "Referred a friend", pts: 100, when: "2 weeks ago", icon: Users },
];

export default function PointsPage() {
  return (
    <Screen bg="page">
      <Header backHref="/profile" title="Points & Rewards" />
      <div className="px-5">
        <Card className="bg-ink text-white !p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-white/60">Current balance</p>
              <p className="mt-1 text-4xl font-bold">120</p>
              <p className="text-xs text-white/60">points</p>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-full bg-brand text-ink">
              <Star className="h-6 w-6" fill="currentColor" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-3">
            <Stat label="Earned" value="+880" />
            <Stat label="Spent" value="-760" />
            <Stat label="Rank" value="#42" />
          </div>
        </Card>
      </div>

      <div className="px-5 pt-4 pb-8">
        <h2 className="text-base font-bold text-ink">History</h2>
        <div className="mt-3 flex flex-col gap-2">
          {history.map((h) => {
            const Icon = h.icon;
            return (
              <Card key={h.id} className="flex items-center gap-3 !p-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink">{h.title}</p>
                  <p className="text-xs text-muted">{h.when}</p>
                </div>
                <span className={`text-sm font-bold ${h.pts > 0 ? "text-success" : "text-danger"}`}>
                  {h.pts > 0 ? "+" : ""}{h.pts} pts
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[10px] uppercase text-white/50">{label}</p>
    </div>
  );
}
