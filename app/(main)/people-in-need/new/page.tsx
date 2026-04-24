import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { ImagePlus } from "lucide-react";

export default function NewHelpRequestPage() {
  return (
    <Screen bg="page">
      <Header backHref="/people-in-need" title="New Request" />
      <form className="flex flex-1 flex-col gap-4 px-5 pb-8" action="/people-in-need">
        <Input label="Title" placeholder="e.g. Need a litre of petrol" />
        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink">Description</span>
          <textarea
            rows={4}
            placeholder="Where are you? What do you need?"
            className="w-full rounded-xl border border-black/5 bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-brand resize-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Offered" placeholder="৳ 200" />
          <Input label="Phone" placeholder="+880 …" />
        </div>
        <button type="button" className="flex h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink/20 bg-white text-muted">
          <ImagePlus className="h-6 w-6" />
          <span className="text-xs font-medium">Add a photo (optional)</span>
        </button>

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="primary" size="lg" fullWidth>Post request</Button>
          <Button href="/people-in-need" variant="ghost" size="md" fullWidth>Cancel</Button>
        </div>
      </form>
    </Screen>
  );
}
