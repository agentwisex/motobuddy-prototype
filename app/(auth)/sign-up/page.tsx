import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignUpPage() {
  return (
    <Screen bg="page">
      <Header backHref="/onboarding" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ink">Create account</h1>
          <p className="mt-2 text-sm text-muted">Join thousands of riders in Bangladesh.</p>
        </div>
        <form className="flex flex-col gap-4" action="/otp">
          <Input label="Full name" placeholder="David Moore" name="name" />
          <Input label="Phone number" placeholder="+880 123 456 789" name="phone" type="tel" />
          <Input label="Email" placeholder="you@example.com" name="email" type="email" />
          <Input label="Password" placeholder="At least 8 characters" name="password" type="password" />
          <p className="text-xs leading-relaxed text-muted">
            By continuing, you agree to our Terms and Privacy Policy.
          </p>
          <Button variant="primary" size="lg" fullWidth className="mt-2">
            Send verification code
          </Button>
        </form>
        <div className="mt-auto pt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-semibold text-ink">Sign in</Link>
        </div>
      </div>
    </Screen>
  );
}
