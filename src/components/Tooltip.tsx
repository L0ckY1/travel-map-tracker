"use client";

type TooltipProps = {
  label: string;
  x: number;
  y: number;
};

export function Tooltip({ label, x, y }: TooltipProps) {
  return (
    <div
      className="pointer-events-none fixed z-50 rounded-lg border border-line bg-white/95 px-2.5 py-1.5 text-xs text-ink shadow-soft"
      style={{ left: x + 12, top: y + 12 }}
    >
      {label}
    </div>
  );
}
