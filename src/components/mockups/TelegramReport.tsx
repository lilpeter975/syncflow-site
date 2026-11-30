import MockupShell from "./MockupShell";

const lowStock = [
  { name: "Áo thun basic trắng, size M", left: 5 },
  { name: "Túi tote canvas", left: 3 },
  { name: "Nón bucket đen", left: 2 },
];

const bars = [38, 52, 44, 61, 49, 70, 64];

export default function TelegramReport({ className = "" }: { className?: string }) {
  return (
    <MockupShell className={`max-w-[400px] ${className}`}>
      <div className="sf-float overflow-hidden rounded-2xl border border-white/10 bg-[#17212B] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b border-white/5 bg-[#202B36] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-bold text-white">
            B
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">Báo cáo shop</p>
            <p className="text-[11px] text-sky-300/80">bot</p>
          </div>
        </div>
        <div className="p-4">
          <div className="sf-pop rounded-2xl rounded-tl-sm bg-[#182533] p-4 ring-1 ring-white/5" style={{ animationDelay: "0.3s" }}>
            <p className="text-sm font-bold text-white">Báo cáo bán hàng 8h</p>
            <p className="text-[11px] text-gray-400">Tổng kết ngày hôm qua</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-[11px] text-gray-400">Doanh thu</p>
                <p className="mt-0.5 text-base font-bold text-emerald-400">12.450.000đ</p>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-[11px] text-gray-400">Số đơn</p>
                <p className="mt-0.5 text-base font-bold text-white">38 đơn</p>
              </div>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5" aria-hidden="true">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t ${i === bars.length - 1 ? "bg-sky-400" : "bg-sky-400/30"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="mt-3 text-xs font-semibold text-amber-300">Hàng sắp hết</p>
            <ul className="mt-1.5 space-y-1.5">
              {lowStock.map((p, i) => (
                <li
                  key={p.name}
                  className="sf-pop flex items-center justify-between gap-3 text-[13px] text-gray-200"
                  style={{ animationDelay: `${0.9 + i * 0.35}s` }}
                >
                  <span className="min-w-0 truncate">{p.name}</span>
                  <span className="shrink-0 rounded-full bg-amber-400/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                    còn {p.left}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-right text-[10px] text-gray-500">08:00</p>
          </div>
        </div>
      </div>
    </MockupShell>
  );
}
