import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { ImagePlus, AlertTriangle } from "lucide-react";

const types = ["Reckless driving", "Wrong parking", "Road hazard", "Accident", "Harassment", "Other"];

export default function ReportPage() {
  return (
    <Screen bg="page">
      <Header backHref="/dashboard" title="Report" />
      <form className="flex flex-1 flex-col gap-4 px-5 pb-8" action="/success">
        <Card className="flex items-center gap-3 !p-3 bg-danger/10 border border-danger/20">
          <AlertTriangle className="h-5 w-5 shrink-0 text-danger" />
          <p className="text-xs text-ink">Reports are reviewed within 24 hours. For emergencies, use SOS.</p>
        </Card>

        <div>
          <p className="mb-1.5 text-sm font-medium text-ink">Type</p>
          <div className="flex flex-wrap gap-2">
            {types.map((t, i) => (
              <button key={t} type="button" className={`rounded-full px-3 py-1.5 text-xs font-medium ${i === 0 ? "bg-ink text-white" : "bg-white text-ink border border-ink/10"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <Input label="Location" placeholder="Where did it happen?" />
        <Input label="Date & time" type="datetime-local" defaultValue="2026-04-24T09:00" />
        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink">Description</span>
          <textarea
            rows={4}
            placeholder="Describe what happened…"
            className="w-full rounded-xl border border-black/5 bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-brand resize-none"
          />
        </div>
        <button type="button" className="flex h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink/20 bg-white text-muted">
          <ImagePlus className="h-6 w-6" />
          <span className="text-xs font-medium">Attach evidence</span>
        </button>

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="danger" size="lg" fullWidth>Submit report</Button>
          <Button href="/dashboard" variant="ghost" size="md" fullWidth>Cancel</Button>
        </div>
      </form>
    </Screen>
  );
}
