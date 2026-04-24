import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { currentUser } from "@/lib/mock-data/user";
import { tasks } from "@/lib/mock-data/tasks";
import { helmets } from "@/lib/mock-data/helmets";
import { helpRequests } from "@/lib/mock-data/help-requests";
import {
  MapPin,
  Phone,
  Bell,
  Menu,
  ChevronRight,
  Droplet,
  Check,
} from "lucide-react";

export default function DashboardPage() {
  const nextTask = tasks.find((t) => !t.completed);
  const firstHelmets = helmets.slice(0, 3);
  const firstHelp = helpRequests[0];

  return (
    <Screen bg="page" showBottomNav activeNav="home">
      <div className="flex items-center justify-between px-5 pt-2">
        <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
          <MapPin className="h-4 w-4 text-ink" />
          <span className="text-xs font-medium text-ink">{currentUser.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <IconBtn><Phone className="h-5 w-5" /></IconBtn>
          <IconBtn><Bell className="h-5 w-5" /></IconBtn>
          <Link href="/side-menu" aria-label="Menu">
            <IconBtn><Menu className="h-5 w-5" /></IconBtn>
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-3 px-5 pt-4">
        <Avatar name={currentUser.name} size="lg" />
        <div>
          <p className="text-sm text-muted">Good morning,</p>
          <p className="text-xl font-bold text-ink">{currentUser.name}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-5 pt-6">
        {/* Today's Task */}
        <Card className="bg-ink text-white">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-white/60">Today&apos;s Task</p>
            <Link href="/tasks" className="text-xs text-brand">See all</Link>
          </div>
          {nextTask && (
            <div className="mt-2 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink">
                <Check className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{nextTask.title}</p>
                <p className="text-xs text-white/60">{nextTask.time ?? "Anytime"} today</p>
              </div>
            </div>
          )}
        </Card>

        {/* Sale Near You */}
        <section>
          <SectionHeader title="Sale Near You" href="/recycle" />
          <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5">
            {firstHelmets.map((h) => (
              <Link
                key={h.id}
                href={`/recycle/${h.id}`}
                className="w-36 shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
              >
                <div className="flex h-24 items-center justify-center bg-gradient-to-br from-brand/30 to-brand">
                  <span className="text-3xl">🪖</span>
                </div>
                <div className="p-2.5">
                  <p className="truncate text-xs font-semibold text-ink">{h.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{h.conditionLabel}</p>
                  <p className="mt-1 text-sm font-bold text-ink">৳{h.priceTaka.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Need Help? */}
        <Link href={`/people-in-need/${firstHelp.id}`}>
          <Card className="bg-info/10 border border-info/20">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-info text-white">
                <Droplet className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-info">Need Help?</p>
                <p className="font-semibold text-ink">{firstHelp.title}</p>
                <p className="text-xs text-muted">{firstHelp.distanceMeters}m · ৳{firstHelp.offeredTaka} · {firstHelp.postedMinutesAgo} min ago</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted" />
            </div>
          </Card>
        </Link>

        {/* Featured Stories */}
        <section>
          <SectionHeader title="Featured Stories" href="/experience" />
          <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5">
            {["🏍️", "🏁", "🌄", "⛽"].map((e, i) => (
              <div key={i} className="h-32 w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-cream to-brand/40 flex items-end p-3">
                <div>
                  <p className="text-3xl">{e}</p>
                  <p className="mt-1 text-xs font-semibold text-ink">Trip {i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Nearby Listing */}
        <section>
          <SectionHeader title="Nearby Listing" href="/location" />
          <Link href="/location">
            <div className="mt-3 h-36 overflow-hidden rounded-2xl bg-gradient-to-br from-mint to-info/30 relative shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, white 1px, transparent 1px), radial-gradient(circle at 70% 70%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-danger text-white shadow-lg">
                  <MapPin className="h-5 w-5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
                12 mechanics nearby
              </div>
            </div>
          </Link>
        </section>
      </div>
    </Screen>
  );
}

function IconBtn({ children }: { children: React.ReactNode }) {
  return (
    <button className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow-sm">
      {children}
    </button>
  );
}

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-base font-bold text-ink">{title}</h2>
      <Link href={href} className="text-xs font-medium text-muted">See all</Link>
    </div>
  );
}
