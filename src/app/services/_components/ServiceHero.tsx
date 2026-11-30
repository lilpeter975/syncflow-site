import type { ReactNode } from "react";
import CTAButton from "@/components/CTAButton";

interface Cta {
  href: string;
  label: string;
}

interface ServiceHeroProps {
  tag: string;
  title: string;
  description: string;
  primary: Cta;
  secondary: Cta;
  mockup: ReactNode;
}

export default function ServiceHero({
  tag,
  title,
  description,
  primary,
  secondary,
  mockup,
}: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-dark-bg py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.10),transparent_50%)]"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="min-w-0">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-light mb-5">
            {tag}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-400">{description}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <CTAButton href={primary.href} variant="primary" size="lg">
              {primary.label}
            </CTAButton>
            <CTAButton href={secondary.href} variant="outline-light" size="lg">
              {secondary.label}
            </CTAButton>
          </div>
        </div>
        <div className="min-w-0 flex justify-center lg:justify-end">{mockup}</div>
      </div>
    </section>
  );
}
