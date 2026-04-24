import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type HeaderProps = {
  title?: string;
  backHref?: string;
  right?: React.ReactNode;
  tint?: "dark" | "light";
};

export default function Header({
  title,
  backHref = "/dashboard",
  right,
  tint = "dark",
}: HeaderProps) {
  const color = tint === "dark" ? "text-ink" : "text-white";
  return (
    <div className={`flex items-center justify-between px-5 py-3 ${color}`}>
      <Link
        href={backHref}
        aria-label="Back"
        className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-ink shadow-sm"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={2.25} />
      </Link>
      {title && <h1 className="text-base font-semibold">{title}</h1>}
      <div className="flex items-center gap-2">{right ?? <div className="h-9 w-9" />}</div>
    </div>
  );
}
