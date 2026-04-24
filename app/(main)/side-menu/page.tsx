import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Avatar from "@/components/ui/Avatar";
import { currentUser } from "@/lib/mock-data/user";
import {
  X,
  User,
  CheckSquare,
  Users,
  Gift,
  Star,
  Recycle,
  FileText,
  BookOpen,
  Camera,
  MapPin,
  MessageCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";

const items = [
  { label: "My Profile", href: "/profile", icon: User },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Friends", href: "/profile/friends", icon: Users },
  { label: "Gifts", href: "/profile/gifts", icon: Gift },
  { label: "Points", href: "/profile/points", icon: Star },
  { label: "Moto Recycle", href: "/recycle", icon: Recycle },
  { label: "Trip History", href: "/trip", icon: MapPin },
  { label: "Gallery", href: "/gallery", icon: Camera },
  { label: "Traffic Laws", href: "/traffic-laws", icon: BookOpen },
  { label: "Instant Assistant", href: "/instant-assistant", icon: MessageCircle },
  { label: "Report", href: "/report", icon: FileText },
];

export default function SideMenuPage() {
  return (
    <Screen bg="ink" statusBarTint="light">
      <div className="flex flex-1 flex-col px-5 pb-8 text-white">
        <div className="flex items-center justify-between pt-2">
          <Link href="/dashboard" aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
            <X className="h-5 w-5" />
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Avatar name={currentUser.name} size="lg" bg="bg-brand" />
          <div>
            <p className="font-bold text-lg">{currentUser.name}</p>
            <p className="text-sm text-white/60">{currentUser.email}</p>
            <p className="mt-1 inline-block rounded-full bg-brand/20 px-2 py-0.5 text-xs text-brand">
              {currentUser.points} points
            </p>
          </div>
        </div>

        <nav className="mt-8 flex flex-col">
          {items.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-4 border-b border-white/5 py-4"
            >
              <Icon className="h-5 w-5 text-white/70" />
              <span className="flex-1 text-sm">{label}</span>
              <ChevronRight className="h-4 w-4 text-white/40" />
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="mt-auto flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm font-semibold"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </Link>
      </div>
    </Screen>
  );
}
