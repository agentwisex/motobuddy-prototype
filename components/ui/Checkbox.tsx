import { Check } from "lucide-react";

type CheckboxProps = {
  checked?: boolean;
  label: string;
  onChange?: () => void;
  tone?: "default" | "dark";
};

export default function Checkbox({
  checked = false,
  label,
  onChange,
  tone = "default",
}: CheckboxProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center gap-3 py-2 text-left"
    >
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
          checked
            ? "border-brand-dark bg-brand"
            : tone === "dark"
              ? "border-white/30 bg-transparent"
              : "border-ink/20 bg-white"
        }`}
      >
        {checked && <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3} />}
      </span>
      <span className={`text-sm ${tone === "dark" ? "text-white" : "text-ink"}`}>
        {label}
      </span>
    </button>
  );
}
