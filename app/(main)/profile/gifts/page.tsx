import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const gifts = [
  { id: "g_1", title: "Free oil change", partner: "Motor Garage", cost: 500, emoji: "🛢️" },
  { id: "g_2", title: "10% off helmet", partner: "Studds BD", cost: 300, emoji: "🪖" },
  { id: "g_3", title: "Free car wash", partner: "BikeCare", cost: 200, emoji: "🧽" },
  { id: "g_4", title: "Fuel ৳500", partner: "Padma Oil", cost: 800, emoji: "⛽" },
];

export default function GiftsPage() {
  return (
    <Screen bg="page">
      <Header backHref="/profile" title="Gifts" />
      <div className="px-5">
        <Card className="bg-gradient-to-br from-brand to-brand-dark text-ink">
          <p className="text-xs font-semibold uppercase">Your balance</p>
          <p className="mt-1 text-3xl font-bold">120 pts</p>
          <p className="mt-0.5 text-xs">Redeem for exclusive rider perks</p>
        </Card>
      </div>
      <div className="grid grid-cols-2 gap-3 px-5 pt-4 pb-8">
        {gifts.map((g) => (
          <Card key={g.id} className="!p-3">
            <div className="flex h-20 items-center justify-center rounded-xl bg-brand/20 text-4xl">{g.emoji}</div>
            <p className="mt-2 text-sm font-semibold text-ink truncate">{g.title}</p>
            <p className="text-xs text-muted truncate">{g.partner}</p>
            <Button variant="dark" size="sm" className="mt-2 w-full">Redeem {g.cost} pts</Button>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
