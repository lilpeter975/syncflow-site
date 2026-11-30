import type { ReactNode } from "react";

const css = `
@keyframes sf-pop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
@keyframes sf-dash{to{stroke-dashoffset:-24}}
@keyframes sf-pulse{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes sf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.sf-pop{animation:sf-pop .55s cubic-bezier(.2,.8,.2,1) both}
.sf-dash{stroke-dasharray:6 6;animation:sf-dash 1.2s linear infinite}
.sf-pulse{animation:sf-pulse 1.4s ease-in-out infinite}
.sf-float{animation:sf-float 6s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.sf-pop,.sf-dash,.sf-pulse,.sf-float{animation:none!important}}
`;

export function MockupStyles() {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

export const CAPTION = "Dữ liệu minh hoạ";

/** Glow backdrop + caption wrapper shared by every mockup. */
export default function MockupShell({
  children,
  className = "",
  caption = CAPTION,
}: {
  children: ReactNode;
  className?: string;
  caption?: string;
}) {
  return (
    <figure className={`relative mx-auto w-full ${className}`}>
      <MockupStyles />
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative">{children}</div>
      <figcaption className="relative mt-3 text-center text-[11px] tracking-wide text-gray-500">
        {caption}
      </figcaption>
    </figure>
  );
}
