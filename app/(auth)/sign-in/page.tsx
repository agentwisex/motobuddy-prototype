import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignInPage() {
  return (
    <Screen bg="page">
      <Header backHref="/onboarding" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ink">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Sign in with your phone number.</p>
        </div>
        <form className="flex flex-col gap-4" action="/dashboard">
          <Input label="Phone number" placeholder="+880 123 456 789" name="phone" type="tel" />
          <Input label="Password" placeholder="Your password" name="password" type="password" />
          <Link href="/login" className="self-end text-sm font-medium text-ink">
            Forgot password?
          </Link>
          <Button variant="primary" size="lg" fullWidth className="mt-2">
            Sign in
          </Button>
        </form>
        <div className="my-6 flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-ink/10" />
          <span>OR</span>
          <span className="h-px flex-1 bg-ink/10" />
        </div>
        <Button href="/login" variant="ghost" size="lg" fullWidth>
          Sign in with email
        </Button>
        <div className="mt-auto pt-6 text-center text-sm text-muted">
          New to Moto Buddy?{" "}
          <Link href="/sign-up" className="font-semibold text-ink">Create account</Link>
        </div>
      </div>
    </Screen>
  );
}
