import { cn } from "@/lib/cn";

type Props = React.ComponentProps<"section"> & { spiral?: boolean; inner?: string };

/** Off-white ruled notebook paper, with spiral binding dots on large screens. */
export function NotebookSection({ spiral = true, className, inner, children, ...rest }: Props) {
  return (
    <section className={cn("notebook", spiral && "notebook-spiral", "py-20 md:py-28", className)} {...rest}>
      <div className={cn("mx-auto max-w-7xl px-5 sm:px-8 lg:pl-20", inner)}>{children}</div>
    </section>
  );
}
