import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Banner from "@/components/ui/Banner";
import { helpRequests } from "@/lib/mock-data/help-requests";
import { Plus, Phone } from "lucide-react";

export default function PeopleInNeedPage() {
  return (
    <Screen bg="page" showBottomNav>
      <Header
        backHref="/dashboard"
        title="People in Need"
        right={
          <Link href="/people-in-need/new" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
            <Plus className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        }
      />
      <div className="px-1">
        <Banner tone="success" title="Post uploaded" body="Your post has been successfully uploaded." />
      </div>

      <div className="flex flex-col gap-3 px-5 pt-4 pb-6">
        {helpRequests.map((r) => (
          <Link key={r.id} href={`/people-in-need/${r.id}`}>
            <Card>
              <div className="flex items-start gap-3">
                <Avatar name={r.requesterName} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-ink truncate">{r.requesterName}</p>
                    <span className="text-xs text-muted shrink-0">{r.postedMinutesAgo} min</span>
                  </div>
                  <p className="mt-0.5 text-sm text-ink">{r.title}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                    <span>{r.distanceMeters >= 1000 ? `${(r.distanceMeters/1000).toFixed(1)} km` : `${r.distanceMeters}m`}</span>
                    <span>·</span>
                    <span className="font-semibold text-ink">৳{r.offeredTaka}</span>
                  </div>
                </div>
                <button className="flex items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-ink">
                  <Phone className="h-3.5 w-3.5" />
                  Call Back
                </button>
              </div>
            </Card>
          </Link>
        ))}

        {/* Ad card */}
        <Card className="bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/30">
          <div className="flex items-center gap-3">
            <div className="text-4xl">🛞</div>
            <div className="flex-1">
              <p className="text-xs font-medium text-accent">Sponsored</p>
              <p className="font-semibold text-ink">Let&apos;s get things rolling</p>
              <p className="text-xs text-muted">Roadside assistance in 15 min</p>
            </div>
          </div>
        </Card>
      </div>
    </Screen>
  );
}
