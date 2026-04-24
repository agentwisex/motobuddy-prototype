"use client";
import { useState } from "react";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Checkbox from "@/components/ui/Checkbox";
import MapMock from "@/components/domain/MapMock";
import { Phone, Hospital } from "lucide-react";

export default function SosPage() {
  const [audience, setAudience] = useState({ public: true, friends: true, emergency: true });
  const [markSafe, setMarkSafe] = useState(false);

  return (
    <Screen bg="page">
      <div className="absolute inset-x-0 top-0 h-[45%]">
        <MapMock pinLabel="Labaid Hospital" className="h-full w-full" />
      </div>
      <div className="relative z-10">
        <Header backHref="/dashboard" title="Emergency" />
      </div>
      <div className="relative z-10 mt-auto flex flex-col gap-3 rounded-t-3xl bg-page px-5 pt-5 pb-8">
        <Card>
          <p className="text-sm font-semibold text-ink">Publish this as:</p>
          <div className="mt-2">
            <Checkbox
              checked={audience.public}
              onChange={() => setAudience((a) => ({ ...a, public: !a.public }))}
              label="Public — all Moto Buddy users nearby"
            />
            <Checkbox
              checked={audience.friends}
              onChange={() => setAudience((a) => ({ ...a, friends: !a.friends }))}
              label="Friends only"
            />
            <Checkbox
              checked={audience.emergency}
              onChange={() => setAudience((a) => ({ ...a, emergency: !a.emergency }))}
              label="Emergency contact"
            />
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-info/15 text-info">
              <Hospital className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-info">Nearest Hospital</p>
              <p className="font-semibold text-ink">Labaid Hospital</p>
              <p className="text-xs text-muted">1.2 km · ~4 min</p>
            </div>
          </div>
        </Card>

        <Checkbox
          checked={markSafe}
          onChange={() => setMarkSafe(!markSafe)}
          label="Mark yourself as safe instead"
        />

        <div className="mt-2 flex gap-3">
          <Button href="/sos/sent" variant="danger" size="lg" fullWidth>
            <Phone className="h-5 w-5" /> Call 999
          </Button>
        </div>
      </div>
    </Screen>
  );
}
