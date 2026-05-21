import type { ReactNode } from "react";

type SketchCardProps = {
  children: ReactNode;
  className?: string;
  rotate?: string;
  id?: string;
};

export function SketchCard({
  children,
  className = "",
  rotate = "rotate-0",
  id,
}: SketchCardProps) {
  return (
    <section
      id={id}
      className={`sketch-border ${rotate} bg-paper shadow-sketch ${className}`}
    >
      {children}
    </section>
  );
}
