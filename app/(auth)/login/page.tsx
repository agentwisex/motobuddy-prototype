import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  return (
    <Screen bg="page">
      <Header backHref="/sign-in" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ink">Sign in with email</h1>
          <p className="mt-2 text-sm text-muted">Use your registered email and password.</p>
        </div>
        <form className="flex flex-col gap-4" action="/dashboard">
          <Input label="Email" placeholder="you@example.com" name="email" type="email" />
          <Input label="Password" placeholder="Your password" name="password" type="password" />
          <Button variant="primary" size="lg" fullWidth className="mt-2">
            Sign in
          </Button>
        </form>
        <div className="mt-auto pt-6 text-center text-sm text-muted">
          Don&apos;t remember your password?{" "}
          <Link href="/otp" className="font-semibold text-ink">Reset via OTP</Link>
        </div>
      </div>
    </Screen>
  );
}
