import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import MapMock from "@/components/domain/MapMock";
import { Search, Navigation, MapPin } from "lucide-react";

const suggestions = [
  { name: "Dhanmondi, Dhaka", detail: "Current location" },
  { name: "Gulshan 1", detail: "3.2 km" },
  { name: "Banani", detail: "4.8 km" },
  { name: "Mohammadpur", detail: "2.1 km" },
  { name: "Mirpur 10", detail: "6.4 km" },
];

export default function LocationPage() {
  return (
    <Screen bg="page">
      <div className="absolute inset-0 h-[55%]">
        <MapMock pinLabel="Dhanmondi" className="h-full w-full" />
      </div>
      <div className="relative z-10">
        <Header backHref="/dashboard" title="Set Location" />
        <div className="px-5 pt-2">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md">
            <Search className="h-4 w-4 text-muted" />
            <input placeholder="Search location" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto rounded-t-3xl bg-page px-5 pt-5 pb-8">
        <Button fullWidth variant="dark" size="lg" className="mb-4">
          <Navigation className="h-5 w-5" /> Use my current location
        </Button>
        <p className="mb-2 text-xs font-semibold uppercase text-muted">Nearby</p>
        <div className="flex flex-col gap-2">
          {suggestions.map((s, i) => (
            <Card key={s.name} className="flex items-center gap-3 !p-3">
              <div className={`grid h-9 w-9 place-items-center rounded-full ${i === 0 ? "bg-brand text-ink" : "bg-ink/5 text-ink"}`}>
                <MapPin className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{s.name}</p>
                <p className="text-xs text-muted">{s.detail}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Screen>
  );
}
