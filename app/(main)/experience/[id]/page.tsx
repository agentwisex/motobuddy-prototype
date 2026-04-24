import Screen from "@/components/layout/Screen";
import Avatar from "@/components/ui/Avatar";
import { posts } from "@/lib/mock-data/posts";
import Link from "next/link";
import { ArrowLeft, Heart, MessageCircle, Share2, Send } from "lucide-react";

type Params = Promise<{ id: string }>;

export default async function ExperienceDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === id) ?? posts[0];

  return (
    <Screen bg="ink" statusBarTint="light">
      <div className="relative flex flex-1 flex-col">
        {/* Full photo */}
        <div className="flex flex-1 items-center justify-center bg-gradient-to-br from-brand/40 via-accent/40 to-danger/40">
          <div className="text-[140px]">🏍️</div>
        </div>

        {/* Top controls */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-white">
          <Link href="/experience" className="grid h-10 w-10 place-items-center rounded-full bg-black/30 backdrop-blur">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <button className="grid h-10 w-10 place-items-center rounded-full bg-black/30 backdrop-blur">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Bottom sheet */}
        <div className="relative z-10 rounded-t-3xl bg-white px-5 pt-4 pb-6">
          <div className="flex items-center gap-3">
            <Avatar name={post.authorName} size="md" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">{post.authorName}</p>
              <p className="text-xs text-muted">{post.postedAt} ago</p>
            </div>
            <button className="rounded-full bg-ink text-white px-4 py-1.5 text-xs font-semibold">Follow</button>
          </div>
          <p className="mt-3 text-sm text-ink leading-relaxed">{post.body}</p>

          <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-3">
            <div className="flex items-center gap-5 text-muted">
              <button className="flex items-center gap-1.5 text-sm text-danger font-semibold">
                <Heart className="h-5 w-5 fill-danger" /> {post.likes + 1}
              </button>
              <button className="flex items-center gap-1.5 text-sm">
                <MessageCircle className="h-5 w-5" /> {post.comments}
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <input
              placeholder="Add a comment…"
              className="flex-1 rounded-full bg-page px-4 py-2.5 text-sm outline-none"
            />
            <button className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Screen>
  );
}
