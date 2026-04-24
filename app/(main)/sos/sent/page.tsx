import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Banner from "@/components/ui/Banner";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import MapMock from "@/components/domain/MapMock";
import { Hospital, Users } from "lucide-react";

export default function SosSentPage() {
  return (
    <Screen bg="page">
      <div className="absolute inset-x-0 top-0 h-[45%]">
        <MapMock pinLabel="Labaid Hospital" className="h-full w-full" />
      </div>
      <div className="relative z-10">
        <Header backHref="/dashboard" title="Emergency" />
        <div className="px-1">
          <Banner
            tone="success"
            title="SOS alert sent"
            body="Your emergency notification has been sent to your selected audience."
          />
        </div>
      </div>
      <div className="relative z-10 mt-auto flex flex-col gap-3 rounded-t-3xl bg-page px-5 pt-5 pb-8">
        <Card>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-success/15 text-success">
              <Users className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-ink">12 people notified</p>
              <p className="text-xs text-muted">Friends · Public · Emergency contact</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-info/15 text-info">
              <Hospital className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-ink">Labaid Hospital dispatched</p>
              <p className="text-xs text-muted">ETA 4 min · 1.2 km</p>
            </div>
          </div>
        </Card>

        <Button href="/dashboard" variant="dark" size="lg" fullWidth>
          Back to home
        </Button>
        <Button href="/sos" variant="ghost" size="md" fullWidth>
          Cancel alert
        </Button>
      </div>
    </Screen>
  );
}
