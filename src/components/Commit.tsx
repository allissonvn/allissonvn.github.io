import type { ReactNode } from "react";

type Props = {
  variant?: "head" | "fork" | "last";
  id?: string;
  className?: string;
  label: ReactNode;
  children: ReactNode;
};

// Cada seção do site é um "commit" na linha do histórico.
export default function Commit({ variant, id, className, label, children }: Props) {
  const classes = ["commit", variant, className].filter(Boolean).join(" ");
  return (
    <article id={id} className={classes}>
      <p className="ref">{label}</p>
      {children}
    </article>
  );
}
