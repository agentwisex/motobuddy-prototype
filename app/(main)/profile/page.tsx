import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import { currentUser } from "@/lib/mock-data/user";
import { Bike, Star, Users, Gift, MapPin, Settings, ChevronRight } from "lucide-react";

export default function ProfilePage() {
  return (
    <Screen bg="page" showBottomNav activeNav="profile">
      <Header backHref="/dashboard" title="Profile" right={
        <Link href="/profile/edit" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
          <Settings className="h-4 w-4" />
        </Link>
      } />

      <div className="relative h-36 bg-gradient-to-br from-accent/40 via-brand/40 to-brand" />
      <div className="-mt-14 flex flex-col items-center px-5">
        <div className="rounded-full border-4 border-page bg-white p-1">
          <Avatar name={currentUser.name} size="lg" />
        </div>
        <h1 className="mt-2 text-xl font-bold text-ink">{currentUser.name}</h1>
        <p className="text-sm text-muted">{currentUser.email}</p>
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold text-ink">
          <Bike className="h-3.5 w-3.5" /> {currentUser.bikeModel}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 px-5">
        <Stat label="Points" value={currentUser.points} />
        <Stat label="Trips" value={42} />
        <Stat label="Friends" value={18} />
      </div>

      <div className="mt-4 flex flex-col gap-2 px-5 pb-8">
        <ProfileLink href="/profile/friends" icon={Users} label="Friends" badge="18" />
        <ProfileLink href="/profile/friend-requests" icon={Users} label="Friend requests" badge="3 new" tone="accent" />
        <ProfileLink href="/profile/gifts" icon={Gift} label="Gifts" />
        <ProfileLink href="/profile/points" icon={Star} label="Points & rewards" />
        <ProfileLink href="/trip" icon={MapPin} label="Trip history" />
        <ProfileLink href="/profile/edit" icon={Settings} label="Edit profile" />
      </div>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <Card className="text-center !p-3">
      <p className="text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </Card>
  );
}

function ProfileLink({ href, icon: Icon, label, badge, tone }: { href: string; icon: React.ComponentType<{ className?: string }>; label: string; badge?: string; tone?: "accent" }) {
  return (
    <Link href={href}>
      <Card className="flex items-center gap-3 !p-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-ink">
          <Icon className="h-5 w-5" />
        </div>
        <span className="flex-1 text-sm font-medium text-ink">{label}</span>
        {badge && (
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${tone === "accent" ? "bg-accent text-white" : "bg-ink/5 text-ink"}`}>
            {badge}
          </span>
        )}
        <ChevronRight className="h-4 w-4 text-muted" />
      </Card>
    </Link>
  );
}
