import Screen from "@/components/layout/Screen";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";

export default function SuccessPage() {
  return (
    <Screen bg="page">
      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-8 text-center">
        <div className="grid h-24 w-24 place-items-center rounded-full bg-success/20">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-success text-white">
            <Check className="h-8 w-8" strokeWidth={3} />
          </div>
        </div>
        <h1 className="mt-6 text-2xl font-bold text-ink">You&apos;re all set</h1>
        <p className="mt-2 max-w-xs text-sm text-muted">
          Welcome to Moto Buddy. Your account is ready to go.
        </p>
      </div>
      <div className="px-6 pb-8">
        <Button href="/dashboard" variant="primary" size="lg" fullWidth>
          Go to dashboard
        </Button>
      </div>
    </Screen>
  );
}
