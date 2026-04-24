import Link from "next/link";
import Screen from "@/components/layout/Screen";
import { Bike } from "lucide-react";

export default function SplashPage() {
  return (
    <Screen bg="ink" statusBarTint="light">
      <Link href="/onboarding" className="flex flex-1 flex-col items-center justify-center gap-6 text-white">
        <div className="grid h-24 w-24 place-items-center rounded-3xl bg-brand text-ink shadow-2xl">
          <Bike className="h-12 w-12" strokeWidth={2.25} />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">Moto Buddy</h1>
          <p className="mt-2 text-sm text-white/60">Ride safe. Ride together.</p>
        </div>
        <p className="absolute bottom-10 text-xs text-white/40">Tap anywhere to continue</p>
      </Link>
    </Screen>
  );
}
