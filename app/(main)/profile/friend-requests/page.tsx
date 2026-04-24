import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { friendRequests } from "@/lib/mock-data/friends";

export default function FriendRequestsPage() {
  return (
    <Screen bg="page">
      <Header backHref="/profile" title="Friend Requests" />
      <div className="flex flex-col gap-3 px-5 pt-2 pb-8">
        {friendRequests.map((r) => (
          <Card key={r.id}>
            <div className="flex items-center gap-3">
              <Avatar name={r.name} size="md" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink">{r.name}</p>
                <p className="text-xs text-muted">{r.bike}</p>
                <p className="mt-0.5 text-[10px] text-muted">{r.mutualCount} mutual friends</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1">Decline</Button>
              <Button variant="primary" size="sm" className="flex-1">Accept</Button>
            </div>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
