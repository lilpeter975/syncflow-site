import MockupShell from "./MockupShell";

type Node = { x: number; y: number; w: number; label: string; sub: string; color: string };

type Copy = { order: string; workflow: string; notify: string; sheet: string; sheetName: string; aria: string; caption?: string };

const viCopy: Copy = {
  order: "Đơn hàng mới",
  workflow: "Workflow",
  notify: "Báo cho team",
  sheet: "Ghi dòng mới",
  sheetName: "Google Sheet",
  aria: "Sơ đồ: Haravan qua n8n tới Telegram và Google Sheet",
};

const buildNodes = (c: Copy): Node[] => [
  { x: 10, y: 100, w: 110, label: "Haravan", sub: c.order, color: "#2563EB" },
  { x: 175, y: 100, w: 110, label: "n8n", sub: c.workflow, color: "#F97316" },
  { x: 340, y: 40, w: 130, label: "Telegram", sub: c.notify, color: "#0EA5E9" },
  { x: 340, y: 160, w: 130, label: c.sheetName, sub: c.sheet, color: "#10B981" },
];

const lines = [
  "M120 130 L175 130",
  "M285 130 C315 130 315 70 340 70",
  "M285 130 C315 130 315 190 340 190",
];

export type FlowCopy = Copy;

export default function FlowDiagram({ className = "", copy = viCopy }: { className?: string; copy?: Copy }) {
  const nodes = buildNodes(copy);
  return (
    <MockupShell className={`max-w-[520px] ${className}`} caption={copy.caption}>
      <div className="sf-float rounded-2xl border border-white/10 bg-dark-surface/90 p-4 shadow-2xl shadow-black/40">
        <svg
          viewBox="0 0 480 260"
          className="h-auto w-full"
          role="img"
          aria-label={copy.aria}
        >
          {lines.map((d) => (
            <g key={d}>
              <path d={d} fill="none" stroke="#374151" strokeWidth="2" />
              <path d={d} fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" className="sf-dash" />
            </g>
          ))}
          {nodes.map((n) => (
            <g key={n.label}>
              <rect x={n.x} y={n.y} width={n.w} height="60" rx="14" fill="#111827" stroke={n.color} strokeWidth="2" />
              <circle cx={n.x + 18} cy={n.y + 30} r="6" fill={n.color} />
              <text x={n.x + 32} y={n.y + 27} fill="#F9FAFB" fontSize="14" fontWeight="700">
                {n.label}
              </text>
              <text x={n.x + 32} y={n.y + 45} fill="#9CA3AF" fontSize="10.5">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </MockupShell>
  );
}
