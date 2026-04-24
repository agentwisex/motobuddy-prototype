import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";

export default function OtpPage() {
  return (
    <Screen bg="page">
      <Header backHref="/sign-up" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ink">Enter code</h1>
          <p className="mt-2 text-sm text-muted">
            We sent a 6-digit code to <span className="font-medium text-ink">+880 123 456 789</span>.
          </p>
        </div>
        <form className="flex flex-col gap-6" action="/profile-set">
          <div className="flex justify-between gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <input
                key={i}
                inputMode="numeric"
                maxLength={1}
                defaultValue={i < 3 ? String(i + 1) : ""}
                className="h-14 w-12 rounded-xl border border-black/5 bg-white text-center text-xl font-bold text-ink outline-none focus:border-brand"
              />
            ))}
          </div>
          <div className="text-center text-sm text-muted">
            Didn&apos;t get the code?{" "}
            <button type="button" className="font-semibold text-ink">Resend</button>
          </div>
          <Button variant="primary" size="lg" fullWidth>Verify</Button>
        </form>
        <div className="mt-auto pt-6 text-center text-sm text-muted">
          Wrong number?{" "}
          <Link href="/sign-up" className="font-semibold text-ink">Go back</Link>
        </div>
      </div>
    </Screen>
  );
}
