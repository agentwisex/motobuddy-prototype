import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Button from "@/components/ui/Button";
import { Shield, Users, MapPin } from "lucide-react";

export default function OnboardingPage() {
  return (
    <Screen bg="page">
      <div className="flex flex-1 flex-col px-6 pt-8 pb-8">
        <div className="flex flex-1 flex-col items-center justify-center gap-8">
          <div className="grid h-48 w-48 place-items-center rounded-full bg-brand/20">
            <div className="grid h-32 w-32 place-items-center rounded-full bg-brand text-ink">
              <Shield className="h-16 w-16" strokeWidth={2} />
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-ink">Safety in every ride</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              One tap SOS, friends nearby, and help when you need it. Built for riders in Bangladesh.
            </p>
          </div>
          <div className="flex gap-4 text-muted">
            <Feature icon={<Shield className="h-4 w-4" />} label="SOS" />
            <Feature icon={<Users className="h-4 w-4" />} label="Community" />
            <Feature icon={<MapPin className="h-4 w-4" />} label="Nearby" />
          </div>
          <div className="flex gap-2">
            <span className="h-1.5 w-6 rounded-full bg-ink" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted/40" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Button href="/sign-up" variant="primary" size="lg" fullWidth>
            Create account
          </Button>
          <Link href="/sign-in" className="text-center text-sm text-muted">
            Already have an account? <span className="font-semibold text-ink">Sign in</span>
          </Link>
        </div>
      </div>
    </Screen>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium">
      {icon}
      <span>{label}</span>
    </div>
  );
}
