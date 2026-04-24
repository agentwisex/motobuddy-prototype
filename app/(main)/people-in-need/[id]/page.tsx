import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import MapMock from "@/components/domain/MapMock";
import { helpRequests } from "@/lib/mock-data/help-requests";
import { Phone, MessageCircle, Clock, MapPin } from "lucide-react";

type Params = Promise<{ id: string }>;

export default async function HelpRequestDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const req = helpRequests.find((r) => r.id === id) ?? helpRequests[0];

  return (
    <Screen bg="page">
      <Header backHref="/people-in-need" title="Request" />
      <div className="flex flex-1 flex-col gap-4 px-5 pb-8">
        <Card>
          <div className="flex items-center gap-3">
            <Avatar name={req.requesterName} size="lg" />
            <div className="flex-1">
              <p className="font-bold text-ink">{req.requesterName}</p>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                <span>{req.postedMinutesAgo} min ago</span>
                <span>·</span>
                <MapPin className="h-3.5 w-3.5" />
                <span>{req.distanceMeters >= 1000 ? `${(req.distanceMeters/1000).toFixed(1)} km away` : `${req.distanceMeters}m away`}</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-semibold text-ink">{req.title}</p>
            <p className="mt-1 text-sm text-muted leading-relaxed">{req.description}</p>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-brand/20 px-4 py-3">
            <span className="text-xs font-medium text-ink">Offering</span>
            <span className="text-lg font-bold text-ink">৳{req.offeredTaka}</span>
          </div>
        </Card>

        <Card className="!p-0 overflow-hidden">
          <MapMock pinLabel={`${req.distanceMeters}m away`} className="h-44 w-full" />
        </Card>

        <div>
          <p className="mb-2 text-sm font-semibold text-ink">Helpers on the way (2)</p>
          <Card>
            <div className="flex flex-col gap-3">
              {["Rahim Khan", "Sadia Rahman"].map((n) => (
                <div key={n} className="flex items-center gap-3">
                  <Avatar name={n} size="sm" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">{n}</p>
                    <p className="text-xs text-muted">ETA ~8 min</p>
                  </div>
                  <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">On the way</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="mt-auto flex gap-3">
          <Button variant="ghost" size="lg" className="flex-1">
            <MessageCircle className="h-5 w-5" /> Message
          </Button>
          <Button variant="primary" size="lg" className="flex-1">
            <Phone className="h-5 w-5" /> Call Back
          </Button>
        </div>
      </div>
    </Screen>
  );
}
