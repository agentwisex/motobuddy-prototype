import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import { tasks } from "@/lib/mock-data/tasks";
import { currentUser } from "@/lib/mock-data/user";
import { Sun, Plus, Check, MapPin } from "lucide-react";

export default function TasksPage() {
  const remaining = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  return (
    <Screen bg="page" showBottomNav>
      <Header backHref="/dashboard" title="Tasks" right={
        <Link href="/tasks/new" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
          <Plus className="h-5 w-5" strokeWidth={2.5} />
        </Link>
      } />

      <div className="px-5 pb-6">
        <div className="flex items-center gap-2 text-sm font-medium text-ink">
          <MapPin className="h-4 w-4" />
          <span>{currentUser.location}</span>
        </div>

        <Card className="mt-4 bg-gradient-to-br from-brand to-brand-dark text-ink">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide">Today</p>
              <p className="mt-1 text-4xl font-bold">32°C</p>
              <p className="mt-1 text-sm font-medium">WOW! It&apos;s a great day to ride</p>
            </div>
            <Sun className="h-12 w-12" strokeWidth={1.5} />
          </div>
        </Card>

        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Remaining Tasks</h2>
            <span className="rounded-full bg-ink/5 px-2 py-0.5 text-xs font-semibold text-ink">{remaining.length}</span>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {remaining.map((t) => (
              <TaskRow key={t.id} title={t.title} time={t.time} done={false} />
            ))}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Completed tasks</h2>
            <span className="rounded-full bg-ink/5 px-2 py-0.5 text-xs font-semibold text-ink">{completed.length}</span>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {completed.map((t) => (
              <TaskRow key={t.id} title={t.title} time={t.time} done />
            ))}
          </div>
        </section>
      </div>
    </Screen>
  );
}

function TaskRow({ title, time, done }: { title: string; time?: string; done: boolean }) {
  return (
    <Card className="flex items-center gap-3 !p-3">
      <div
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${
          done ? "border-success bg-success text-white" : "border-ink/20"
        }`}
      >
        {done && <Check className="h-4 w-4" strokeWidth={3} />}
      </div>
      <div className="flex-1">
        <p className={`text-sm font-medium ${done ? "line-through text-muted" : "text-ink"}`}>{title}</p>
        {time && <p className="text-xs text-muted">{time}</p>}
      </div>
    </Card>
  );
}
