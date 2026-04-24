import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function NewTaskPage() {
  return (
    <Screen bg="page">
      <Header backHref="/tasks" title="New Task" />
      <form className="flex flex-1 flex-col gap-4 px-5 pb-8" action="/tasks">
        <Input label="Title" placeholder="e.g. Oil change" />
        <Input label="Description" placeholder="Add any notes" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Date" type="date" defaultValue="2026-04-25" />
          <Input label="Time" type="time" defaultValue="10:00" />
        </div>

        <div>
          <p className="mb-1.5 text-sm font-medium text-ink">Remind me</p>
          <div className="flex flex-wrap gap-2">
            {["10 min", "30 min", "1 hour", "1 day", "None"].map((r, i) => (
              <button key={r} type="button" className={`rounded-full px-3 py-1.5 text-xs font-medium ${i === 1 ? "bg-ink text-white" : "bg-white text-ink border border-ink/10"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-2">
          <Button variant="primary" size="lg" fullWidth>Add task</Button>
          <Button href="/tasks" variant="ghost" size="md" fullWidth>Cancel</Button>
        </div>
      </form>
    </Screen>
  );
}
