import type { ComponentProps } from "react";

/** Bande pleine largeur dont le contenu reste centré sur 1296px. */
export default function Section({
  className = "",
  children,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={`px-[clamp(20px,5vw,72px)] py-[clamp(56px,7vw,104px)] ${className}`}
      {...props}
    >
      <div className="mx-auto max-w-[1296px]">{children}</div>
    </section>
  );
}
