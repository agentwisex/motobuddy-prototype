import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import { friends } from "@/lib/mock-data/friends";
import { Search, MessageCircle } from "lucide-react";

export default function FriendsPage() {
  return (
    <Screen bg="page">
      <Header backHref="/profile" title="Friends" />
      <div className="px-5">
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm">
          <Search className="h-4 w-4 text-muted" />
          <input placeholder="Search friends" className="flex-1 bg-transparent text-sm outline-none" />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-5 pt-4 pb-8">
        {friends.map((f) => (
          <Card key={f.id} className="flex items-center gap-3 !p-3">
            <div className="relative">
              <Avatar name={f.name} size="md" />
              <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${f.status === "online" ? "bg-success" : "bg-muted"}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">{f.name}</p>
              <p className="text-xs text-muted">{f.bike}</p>
            </div>
            <button className="grid h-9 w-9 place-items-center rounded-full bg-brand text-ink">
              <MessageCircle className="h-4 w-4" />
            </button>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
