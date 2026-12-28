import type { ReactNode } from "react";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="display text-[clamp(44px,7vw,100px)] leading-none">
      {children}
    </h2>
  );
}
