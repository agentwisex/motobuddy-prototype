import Link from "next/link";

type Variant = "primary" | "dark" | "danger" | "success" | "ghost";
type Size = "md" | "lg" | "sm";

const variantClass: Record<Variant, string> = {
  primary: "bg-brand text-ink",
  dark: "bg-ink text-white",
  danger: "bg-danger text-white",
  success: "bg-success text-white",
  ghost: "border border-ink/10 bg-white text-ink",
};

const sizeClass: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-6 py-4 text-base",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = BaseProps & { href: string };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "md",
    fullWidth,
    className = "",
    children,
  } = props;

  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[0.98] ${variantClass[variant]} ${sizeClass[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, href: _h, ...rest } = props as ButtonAsButton;
  void _v; void _s; void _f; void _c; void _ch; void _h;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
