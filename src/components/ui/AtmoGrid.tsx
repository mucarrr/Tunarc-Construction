import { cn } from "@/lib/cn";

type AtmoGridProps = {
  className?: string;
  /** Side ink fade. Default on. */
  vignette?: boolean;
};

/**
 * AtmoGrid — saved hero backdrop:
 * atmospheric wash + architectural 72px grid + optional side vignette.
 * Use as an absolute fill inside a `relative overflow-hidden` parent.
 */
export function AtmoGrid({ className, vignette = true }: AtmoGridProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div className="atmo-wash absolute inset-0" />
      <div className="atmo-grid absolute inset-0 opacity-70" />
      {vignette ? <div className="atmo-vignette absolute inset-y-0 right-0 w-[42%]" /> : null}
    </div>
  );
}
