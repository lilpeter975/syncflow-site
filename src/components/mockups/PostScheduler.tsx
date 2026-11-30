import MockupShell from "./MockupShell";

type Channel = "Facebook" | "Instagram" | "Telegram";

const chip: Record<Channel, string> = {
  Facebook: "bg-blue-500/20 text-blue-300",
  Instagram: "bg-pink-500/20 text-pink-300",
  Telegram: "bg-sky-500/20 text-sky-300",
};
const short: Record<Channel, string> = { Facebook: "FB", Instagram: "IG", Telegram: "TG" };

const days: { d: string; posts: Channel[] }[] = [
  { d: "T2", posts: ["Facebook", "Telegram"] },
  { d: "T3", posts: ["Instagram"] },
  { d: "T4", posts: ["Facebook", "Instagram", "Telegram"] },
  { d: "T5", posts: [] },
  { d: "T6", posts: ["Facebook"] },
  { d: "T7", posts: ["Instagram", "Telegram"] },
  { d: "CN", posts: ["Facebook"] },
];

const queue: { time: string; title: string; channels: Channel[] }[] = [
  { time: "09:00", title: "Giới thiệu bộ sưu tập mới", channels: ["Facebook", "Instagram"] },
  { time: "12:00", title: "Mẹo chọn size cho khách", channels: ["Telegram"] },
  { time: "19:30", title: "Ưu đãi cuối tuần", channels: ["Facebook", "Telegram"] },
];

export default function PostScheduler({ className = "" }: { className?: string }) {
  return (
    <MockupShell className={`max-w-[460px] ${className}`}>
      <div className="sf-float rounded-2xl border border-white/10 bg-dark-surface/90 p-4 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Lịch đăng bài tuần này</p>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            Đã lên lịch
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {days.map((day, i) => (
            <div key={day.d} className="rounded-lg bg-white/5 p-1.5">
              <p className="text-center text-[10px] font-semibold text-gray-400">{day.d}</p>
              <div className="mt-1.5 flex min-h-[3.5rem] flex-col gap-1">
                {day.posts.map((c, j) => (
                  <span
                    key={`${c}-${j}`}
                    className={`sf-pop rounded px-1 py-0.5 text-center text-[9px] font-bold ${chip[c]}`}
                    style={{ animationDelay: `${0.3 + i * 0.12 + j * 0.1}s` }}
                  >
                    {short[c]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs font-semibold text-gray-400">Hàng đợi hôm nay</p>
        <ul className="mt-2 space-y-2">
          {queue.map((q, i) => (
            <li
              key={q.time}
              className="sf-pop flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2"
              style={{ animationDelay: `${1.2 + i * 0.3}s` }}
            >
              <span className="text-xs font-bold text-primary-light">{q.time}</span>
              <span className="min-w-0 flex-1 truncate text-[13px] text-gray-200">{q.title}</span>
              <span className="flex shrink-0 gap-1">
                {q.channels.map((c) => (
                  <span key={c} className={`rounded px-1 py-0.5 text-[9px] font-bold ${chip[c]}`}>
                    {short[c]}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MockupShell>
  );
}
