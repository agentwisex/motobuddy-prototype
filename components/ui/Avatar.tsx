type AvatarProps = {
  name: string;
  size?: "sm" | "md" | "lg";
  bg?: string;
};

const sizeClass = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
};

export default function Avatar({ name, size = "md", bg }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const palette = [
    "bg-brand",
    "bg-info",
    "bg-success",
    "bg-accent",
    "bg-danger",
  ];
  const idx = name.charCodeAt(0) % palette.length;
  const bgCls = bg ?? palette[idx];

  return (
    <div
      className={`grid place-items-center rounded-full font-semibold text-white ${bgCls} ${sizeClass[size]}`}
    >
      {initials || "?"}
    </div>
  );
}
