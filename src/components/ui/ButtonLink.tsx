import type { ComponentProps } from "react";

const TONES = {
  ink: "bg-ink text-white",
  white: "bg-white shadow-button",
  mint: "bg-mint shadow-button",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & { tone?: keyof typeof TONES };

export default function ButtonLink({
  tone = "white",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`pressable inline-flex min-h-14 items-center rounded-xl border-4 border-ink px-6 py-2 font-bold ${TONES[tone]} ${className}`}
      {...props}
    />
  );
}
