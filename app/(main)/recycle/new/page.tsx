import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { ImagePlus } from "lucide-react";

export default function NewListingPage() {
  return (
    <Screen bg="page">
      <Header backHref="/recycle" title="Post Listing" />
      <form className="flex flex-1 flex-col gap-4 px-5 pb-8" action="/recycle">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <button key={i} type="button" className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink/15 bg-white text-muted">
              <ImagePlus className="h-5 w-5" />
              <span className="text-[10px]">Photo</span>
            </button>
          ))}
        </div>

        <Input label="Title" placeholder="e.g. AuraDefender Helmet" />
        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink">Description</span>
          <textarea
            rows={3}
            placeholder="Describe the item, wear, warranty…"
            className="w-full rounded-xl border border-black/5 bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-brand resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input label="Price" placeholder="৳ 4500" />
          <div>
            <span className="mb-1.5 block text-sm font-medium text-ink">Condition</span>
            <select className="w-full rounded-xl border border-black/5 bg-white px-4 py-3 text-base text-ink outline-none appearance-none">
              <option>Like new</option>
              <option>Good</option>
              <option>Used</option>
            </select>
          </div>
        </div>

        <Input label="Location" placeholder="Dhanmondi, Dhaka" />

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="primary" size="lg" fullWidth>Post listing</Button>
          <Button href="/recycle" variant="ghost" size="md" fullWidth>Cancel</Button>
        </div>
      </form>
    </Screen>
  );
}
