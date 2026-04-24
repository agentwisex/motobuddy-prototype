import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { currentUser } from "@/lib/mock-data/user";
import { Camera, FileText, Lock, Link2, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function EditProfilePage() {
  return (
    <Screen bg="page">
      <div className="relative h-56 bg-gradient-to-br from-accent/40 via-brand/30 to-info/20">
        <div className="absolute inset-x-0 top-0">
          <Header backHref="/profile" right={
            <Button href="/profile" variant="success" size="sm">Save</Button>
          } />
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <div className="relative">
            <Avatar name={currentUser.name} size="lg" />
            <button className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-ink shadow-md">
              <Camera className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-5 pt-4 pb-8">
        <Card className="text-center !p-5">
          <div className="grid mx-auto h-12 w-12 place-items-center rounded-full bg-brand/20">
            <FileText className="h-6 w-6 text-brand-dark" />
          </div>
          <p className="mt-2 text-sm font-semibold text-brand-dark">Driving License</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Your driving license information has been successfully uploaded and waiting for admin approval.
          </p>
          <Button variant="dark" size="sm" className="mt-3">Okay</Button>
        </Card>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-muted">Basic information</p>
          <div className="flex flex-col gap-3">
            <Input label="Name" defaultValue={currentUser.name} />
            <Input label="Phone" defaultValue={currentUser.phone} />
            <Input label="Email" defaultValue={currentUser.email} />
            <Input label="Bike model" defaultValue={currentUser.bikeModel} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link href="/change-password">
            <Card className="flex items-center gap-3 !p-3">
              <Lock className="h-5 w-5 text-muted" />
              <span className="flex-1 text-sm font-medium text-ink">Change password</span>
              <ChevronRight className="h-4 w-4 text-muted" />
            </Card>
          </Link>
          <Card className="flex items-center gap-3 !p-3">
            <Link2 className="h-5 w-5 text-muted" />
            <span className="flex-1 text-sm font-medium text-ink">Generate invitation link</span>
            <ChevronRight className="h-4 w-4 text-muted" />
          </Card>
        </div>
      </div>
    </Screen>
  );
}
