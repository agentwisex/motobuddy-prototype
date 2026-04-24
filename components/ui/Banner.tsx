import { CheckCircle2, AlertTriangle, Info } from "lucide-react";

type BannerProps = {
  tone?: "success" | "danger" | "info";
  title: string;
  body?: string;
};

const toneMap = {
  success: { bg: "bg-success", Icon: CheckCircle2 },
  danger: { bg: "bg-danger", Icon: AlertTriangle },
  info: { bg: "bg-info", Icon: Info },
};

export default function Banner({ tone = "success", title, body }: BannerProps) {
  const { bg, Icon } = toneMap[tone];
  return (
    <div className={`mx-4 mt-2 flex items-start gap-3 rounded-xl ${bg} px-4 py-3 text-white shadow-lg`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.5} />
      <div className="text-sm">
        <p className="font-semibold">{title}</p>
        {body && <p className="mt-0.5 opacity-90">{body}</p>}
      </div>
    </div>
  );
}
