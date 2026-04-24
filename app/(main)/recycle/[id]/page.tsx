import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { helmets } from "@/lib/mock-data/helmets";
import { Heart, Shield, Truck, Star } from "lucide-react";

type Params = Promise<{ id: string }>;

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const h = helmets.find((x) => x.id === id) ?? helmets[0];

  return (
    <Screen bg="page">
      <div className="relative flex h-72 items-center justify-center bg-gradient-to-br from-brand/40 to-brand">
        <div className="text-[120px]">🪖</div>
        <div className="absolute top-0 left-0 right-0">
          <Header backHref="/recycle" right={
            <button className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-sm">
              <Heart className="h-5 w-5" />
            </button>
          } />
        </div>
      </div>

      <div className="flex flex-1 flex-col rounded-t-3xl -mt-6 bg-page px-5 pt-5 pb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-dark">{h.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-ink">{h.title}</h1>
          <div className="mt-1 flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-brand text-brand" />
            <span className="text-sm font-semibold text-ink">4.8</span>
            <span className="text-xs text-muted">(23 reviews)</span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-ink">Description</p>
          <p className="mt-1 text-sm text-muted leading-relaxed">
            Full-face helmet with anti-fog visor and excellent ventilation. In {h.conditionLabel.toLowerCase()} condition. Comes with original box and strap.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Tag label={`Condition: ${h.conditionLabel}`} />
            <Tag label="Size: L" />
            <Tag label="Unisex" />
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-ink">Seller</p>
          <div className="mt-2 flex items-center gap-3">
            <Avatar name="Rahim Khan" size="md" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">Rahim Khan</p>
              <p className="text-xs text-muted">Dhanmondi · 4.9 ★</p>
            </div>
            <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">Verified</span>
          </div>
        </div>

        <div className="mt-3 flex gap-3">
          <InfoChip icon={<Shield className="h-4 w-4" />} label="Buyer protection" />
          <InfoChip icon={<Truck className="h-4 w-4" />} label="Meetup or delivery" />
        </div>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <div>
            <p className="text-xs text-muted">Price</p>
            <p className="text-2xl font-bold text-ink">৳{h.priceTaka.toLocaleString()}</p>
          </div>
          <Button variant="primary" size="lg" className="ml-auto">Contact seller</Button>
        </div>
      </div>
    </Screen>
  );
}

function Tag({ label }: { label: string }) {
  return <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-medium text-ink">{label}</span>;
}

function InfoChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-1 items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-medium text-ink shadow-sm">
      {icon} {label}
    </div>
  );
}
