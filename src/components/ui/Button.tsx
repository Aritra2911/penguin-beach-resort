import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

 const base =
  "inline-flex items-center justify-center rounded-full font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-ocean-700 text-white hover:bg-ocean-800 shadow-soft shadow-ocean-950/10",
  secondary:
    "bg-white/70 text-slate-900 hover:bg-white border border-white/60 backdrop-blur-md",
  ghost: "bg-transparent text-white/90 hover:bg-white/10 border border-white/15"
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base"
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  size?: Size;
  href?: string;
}) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {props.children}
      </Link>
    );
  }

  return <button className={classes} {...props} />;
}

