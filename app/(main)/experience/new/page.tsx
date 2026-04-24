import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import { currentUser } from "@/lib/mock-data/user";
import { ImagePlus, MapPin, Smile } from "lucide-react";

export default function NewExperiencePage() {
  return (
    <Screen bg="page">
      <Header backHref="/experience" title="New Post" right={
        <Button href="/experience" variant="primary" size="sm">Post</Button>
      } />
      <div className="flex flex-1 flex-col px-5 pb-8">
        <div className="flex items-center gap-3">
          <Avatar name={currentUser.name} size="md" />
          <div>
            <p className="text-sm font-semibold text-ink">{currentUser.name}</p>
            <span className="rounded-full bg-ink/5 px-2 py-0.5 text-xs font-medium text-ink">Public</span>
          </div>
        </div>

        <textarea
          rows={6}
          autoFocus
          placeholder="Share your ride…"
          className="mt-4 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted resize-none"
        />

        <button className="mt-2 flex h-44 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-ink/15 bg-white text-muted">
          <ImagePlus className="h-8 w-8" />
          <span className="text-sm font-medium">Add photos</span>
        </button>

        <div className="mt-4 flex flex-col gap-2 border-t border-ink/5 pt-4">
          <button className="flex items-center gap-3 py-2 text-sm text-ink">
            <MapPin className="h-5 w-5 text-accent" /> Add location
          </button>
          <button className="flex items-center gap-3 py-2 text-sm text-ink">
            <Smile className="h-5 w-5 text-brand-dark" /> How are you feeling?
          </button>
        </div>
      </div>
    </Screen>
  );
}
