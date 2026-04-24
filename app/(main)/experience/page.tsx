import Link from "next/link";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { posts, stories } from "@/lib/mock-data/posts";
import { Heart, MessageCircle, Share2, Plus, MoreHorizontal } from "lucide-react";

export default function ExperiencePage() {
  return (
    <Screen bg="cream" showBottomNav>
      <Header
        backHref="/dashboard"
        title="Experience"
        right={
          <Link href="/experience/new" className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
            <Plus className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        }
      />

      {/* Stories */}
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 py-3">
        {stories.map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-1">
            <div className={`relative grid h-16 w-16 place-items-center rounded-full ${s.isSelf ? "bg-white border-2 border-dashed border-ink/30" : "bg-gradient-to-br from-brand to-accent p-0.5"}`}>
              {s.isSelf ? <Plus className="h-6 w-6 text-ink" /> : <Avatar name={s.name} size="md" />}
            </div>
            <span className="text-[10px] font-medium text-ink">{s.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div className="flex flex-col gap-3 px-5 pt-1 pb-6">
        {posts.map((p, i) => (
          <Link key={p.id} href={`/experience/${p.id}`}>
            <Card>
              <div className="flex items-center gap-3">
                <Avatar name={p.authorName} size="md" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{p.authorName}</p>
                  <p className="text-xs text-muted">{p.postedAt} ago</p>
                </div>
                <MoreHorizontal className="h-5 w-5 text-muted" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink">{p.body}</p>
              <div className={`mt-3 h-44 rounded-xl bg-gradient-to-br ${i % 3 === 0 ? "from-brand/40 to-accent/40" : i % 3 === 1 ? "from-info/30 to-success/30" : "from-cream to-brand/30"} flex items-center justify-center text-5xl`}>
                {["🏍️", "🏁", "🛣️"][i % 3]}
              </div>
              <div className="mt-3 flex items-center gap-5 text-muted">
                <span className="flex items-center gap-1.5 text-sm">
                  <Heart className="h-4 w-4" /> {p.likes}
                </span>
                <span className="flex items-center gap-1.5 text-sm">
                  <MessageCircle className="h-4 w-4" /> {p.comments}
                </span>
                <span className="ml-auto flex items-center gap-1.5 text-sm">
                  <Share2 className="h-4 w-4" />
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Screen>
  );
}
