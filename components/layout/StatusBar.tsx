import { Signal, Wifi, BatteryFull } from "lucide-react";

export default function StatusBar({
  tint = "dark",
}: {
  tint?: "dark" | "light";
}) {
  const color = tint === "dark" ? "text-ink" : "text-white";
  return (
    <div
      className={`flex items-center justify-between px-6 pt-3 pb-2 text-sm font-semibold ${color}`}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-3.5 w-3.5" strokeWidth={2.5} />
        <Wifi className="h-3.5 w-3.5" strokeWidth={2.5} />
        <BatteryFull className="h-4 w-4" strokeWidth={2.5} />
      </div>
    </div>
  );
}
