import { cn } from "@/lib/cn";

type Props = React.ComponentProps<"section"> & {
  soft?: boolean;
  as?: "section" | "div" | "footer";
  inner?: string;
};

/**
 * Procedural low-poly rainbow (static SVG generated at build, see app/bg) with a
 * very slow shimmer sweep. Use dark ink text on top, never white.
 */
export function LowPolyBackground({ soft, as = "section", className, inner, children, ...rest }: Props) {
  const Tag = as as "section";
  return (
    <Tag className={cn(soft ? "lowpoly-soft" : "lowpoly", className)} {...rest}>
      <div className={cn("mx-auto max-w-7xl px-5 sm:px-8", inner)}>{children}</div>
    </Tag>
  );
}
