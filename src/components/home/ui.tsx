import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrow } from "./icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionTitle({
  title,
  lead,
  align = "left",
}: {
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-balance text-[1.75rem] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[2.5rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">{lead}</p>
      )}
    </div>
  );
}

type BtnVariant = "primary" | "ghost" | "accent";

const btnStyles: Record<BtnVariant, string> = {
  primary:
    "bg-primary text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.7)] hover:bg-primary-light",
  accent:
    "bg-accent text-white shadow-[0_8px_24px_-8px_rgba(249,115,22,0.6)] hover:bg-accent-dark",
  ghost: "border border-white/15 bg-white/[0.03] text-slate-100 hover:border-white/30 hover:bg-white/[0.06]",
};

export function Btn({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
}) {
  return (
    <Link
      href={href}
      className={`sf-focus group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-[0.95rem] font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${btnStyles[variant]}`}
    >
      {children}
      <IconArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
