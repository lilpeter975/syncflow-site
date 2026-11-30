import MockupShell from "./MockupShell";

const notes = [
  "Chốt kế hoạch tuần sau",
  "Anh Nam gửi báo giá trước thứ Năm",
  "Chị Lan cập nhật trang sản phẩm",
  "Kiểm tra lại quy trình hoàn đơn",
];

const tasks = [
  { key: "OPS-101", title: "Gửi báo giá cho đối tác", who: "N", due: "Thứ Năm", tag: "Cao", tagCls: "bg-red-500/20 text-red-300" },
  { key: "OPS-102", title: "Cập nhật trang sản phẩm", who: "L", due: "Thứ Sáu", tag: "Vừa", tagCls: "bg-amber-500/20 text-amber-300" },
  { key: "OPS-103", title: "Rà soát quy trình hoàn đơn", who: "M", due: "Tuần sau", tag: "Thấp", tagCls: "bg-emerald-500/20 text-emerald-300" },
];

export default function OpsBoard({ className = "" }: { className?: string }) {
  return (
    <MockupShell className={`max-w-[480px] ${className}`}>
      <div className="sf-float rounded-2xl border border-white/10 bg-dark-surface/90 p-4 shadow-2xl shadow-black/40">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-xs font-semibold text-gray-300">Ghi chú cuộc họp</p>
          <ul className="mt-2 space-y-1.5">
            {notes.map((n) => (
              <li key={n} className="flex gap-2 text-[13px] text-gray-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500" />
                {n}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-center gap-2 py-2 text-[11px] font-semibold text-primary-light" aria-hidden="true">
          <span className="sf-pulse">▼</span> Tự động tạo task <span className="sf-pulse">▼</span>
        </div>
        <ul className="space-y-2">
          {tasks.map((t, i) => (
            <li
              key={t.key}
              className="sf-pop rounded-xl border border-white/10 bg-[#0F1A2E] p-3"
              style={{ animationDelay: `${0.4 + i * 0.5}s` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-primary-light">{t.key}</span>
                <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${t.tagCls}`}>{t.tag}</span>
              </div>
              <p className="mt-1 text-[13px] font-medium text-white">{t.title}</p>
              <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400">
                <span>Hạn: {t.due}</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {t.who}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </MockupShell>
  );
}
