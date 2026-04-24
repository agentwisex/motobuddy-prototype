import Link from "next/link";
import { Home, User, AlertTriangle } from "lucide-react";

type BottomNavProps = {
  active?: "home" | "profile" | "sos";
};

export default function BottomNav({ active }: BottomNavProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0">
      <div className="pointer-events-auto mx-auto flex max-w-[390px] items-end justify-between border-t border-black/5 bg-white px-10 pt-3 pb-5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)]">
        <Link
          href="/dashboard"
          className={`flex flex-col items-center gap-1 ${
            active === "home" ? "text-ink" : "text-muted"
          }`}
        >
          <Home className="h-6 w-6" strokeWidth={active === "home" ? 2.5 : 1.75} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link
          href="/sos"
          aria-label="SOS"
          className="-mt-8 grid h-16 w-16 place-items-center rounded-full bg-danger text-white shadow-[0_6px_20px_rgba(225,29,63,0.4)]"
        >
          <AlertTriangle className="h-7 w-7" strokeWidth={2.5} />
        </Link>
        <Link
          href="/profile"
          className={`flex flex-col items-center gap-1 ${
            active === "profile" ? "text-ink" : "text-muted"
          }`}
        >
          <User className="h-6 w-6" strokeWidth={active === "profile" ? 2.5 : 1.75} />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </div>
    </div>
  );
}
