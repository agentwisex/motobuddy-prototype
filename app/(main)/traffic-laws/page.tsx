import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Banner from "@/components/ui/Banner";
import { ChevronRight, Lightbulb } from "lucide-react";

const laws = [
  "Keep right on multi-lane highways",
  "Always wear a helmet (rider + pillion)",
  "Speed limit: 40 km/h in city, 80 km/h on highway",
  "Headlights on during day is mandatory",
  "Carry a valid driving license at all times",
  "No riding on footpaths or pedestrian zones",
  "Give way to emergency vehicles immediately",
  "Hand signals required before turning / stopping",
  "Maximum 2 people per motorcycle by law",
  "Yellow light = prepare to stop, not speed up",
];

export default function TrafficLawsPage() {
  return (
    <Screen bg="page">
      <Header backHref="/dashboard" title="Traffic Laws" />
      <div className="px-1">
        <Banner tone="info" title="Knowledge is safety" body="Read, follow, and share with your friends." />
      </div>
      <div className="px-5 pt-4 pb-8">
        <Card className="mb-3 bg-brand/20 border border-brand/30">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase text-ink">Traffic Law Expertise</p>
              <p className="text-xs text-muted">You have reviewed 5 laws following traffic safety.</p>
            </div>
          </div>
        </Card>

        <p className="mb-2 text-xs font-semibold uppercase text-muted">List of Traffic Laws</p>
        <div className="flex flex-col gap-2">
          {laws.map((law, i) => (
            <Card key={i} className="flex items-center gap-3 !p-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/20 text-xs font-bold text-ink">{i + 1}</span>
              <span className="flex-1 text-sm text-ink">{law}</span>
              <ChevronRight className="h-4 w-4 text-muted" />
            </Card>
          ))}
        </div>
      </div>
    </Screen>
  );
}
