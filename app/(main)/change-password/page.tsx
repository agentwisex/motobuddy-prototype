import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Lock } from "lucide-react";

export default function ChangePasswordPage() {
  return (
    <Screen bg="page">
      <Header backHref="/profile/edit" title="Change Password" />
      <form className="flex flex-1 flex-col gap-4 px-5 pb-8" action="/profile">
        <div className="my-2 grid mx-auto h-16 w-16 place-items-center rounded-full bg-brand/20">
          <Lock className="h-8 w-8 text-brand-dark" />
        </div>

        <Input label="Current password" type="password" placeholder="••••••••" />
        <Input label="New password" type="password" placeholder="At least 8 characters" />
        <Input label="Confirm new password" type="password" placeholder="Repeat new password" />

        <div className="rounded-xl bg-info/10 p-3 text-xs text-ink">
          <p className="font-semibold">Password tips</p>
          <ul className="mt-1 list-disc pl-4 text-muted">
            <li>Use at least 8 characters</li>
            <li>Mix letters, numbers, and symbols</li>
            <li>Don&apos;t reuse old passwords</li>
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="primary" size="lg" fullWidth>Update password</Button>
          <Button href="/profile/edit" variant="ghost" size="md" fullWidth>Cancel</Button>
        </div>
      </form>
    </Screen>
  );
}
