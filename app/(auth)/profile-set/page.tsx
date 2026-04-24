import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Camera } from "lucide-react";

export default function ProfileSetPage() {
  return (
    <Screen bg="page">
      <Header backHref="/otp" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ink">Set up profile</h1>
          <p className="mt-2 text-sm text-muted">A few details to get you started.</p>
        </div>
        <div className="mb-6 flex justify-center">
          <button className="relative grid h-24 w-24 place-items-center rounded-full bg-brand/30">
            <Camera className="h-8 w-8 text-ink" strokeWidth={2} />
            <span className="absolute bottom-0 right-0 grid h-7 w-7 place-items-center rounded-full bg-ink text-white text-xs font-bold">+</span>
          </button>
        </div>
        <form className="flex flex-col gap-4" action="/success">
          <Input label="Display name" placeholder="What should we call you?" />
          <Input label="Bike model" placeholder="e.g. Yamaha FZ-S" />
          <Input label="Location" placeholder="Dhanmondi, Dhaka" />
          <Button variant="primary" size="lg" fullWidth className="mt-auto">
            Finish
          </Button>
        </form>
      </div>
    </Screen>
  );
}
