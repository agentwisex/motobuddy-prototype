import { MapPin } from "lucide-react";

type MapMockProps = {
  pinLabel?: string;
  className?: string;
};

export default function MapMock({ pinLabel, className = "" }: MapMockProps) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-mint via-white to-info/20 ${className}`}>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 400 400" preserveAspectRatio="none">
        <path d="M 0 120 Q 100 140 200 100 T 400 120" stroke="#9ca3af" strokeWidth="3" fill="none" />
        <path d="M 0 240 Q 120 220 220 260 T 400 250" stroke="#9ca3af" strokeWidth="3" fill="none" />
        <path d="M 180 0 Q 200 150 140 260 T 170 400" stroke="#9ca3af" strokeWidth="3" fill="none" />
      </svg>
      <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        {pinLabel && (
          <div className="mb-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-md">
            {pinLabel}
          </div>
        )}
        <div className="grid h-12 w-12 place-items-center rounded-full bg-danger text-white shadow-lg">
          <MapPin className="h-6 w-6" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
