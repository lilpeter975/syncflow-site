import MockupShell from "./MockupShell";

type Msg = { from: "customer" | "bot"; text: string };

const messages: Msg[] = [
  { from: "customer", text: "Shop ơi, áo thun basic size M còn hàng không?" },
  {
    from: "bot",
    text: "Chào bạn! Mẫu này size M còn hàng ạ. Bạn muốn xem thêm màu khác không?",
  },
  { from: "customer", text: "Đơn SF1024 của mình giao tới đâu rồi?" },
  {
    from: "bot",
    text: "Đơn SF1024 đang trên đường giao, dự kiến đến trong ngày mai. Cần hỗ trợ thêm, mình chuyển nhân viên cho bạn nhé.",
  },
];

export default function ZaloChat({ className = "" }: { className?: string }) {
  return (
    <MockupShell className={`max-w-[320px] ${className}`}>
      <div className="sf-float overflow-hidden rounded-[2rem] border-4 border-gray-700 bg-gray-100 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 bg-[#0068FF] px-4 py-3 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0068FF]">
            OA
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">Shop Mẫu</p>
            <p className="text-[11px] text-white/80">Zalo Official Account</p>
          </div>
        </div>
        <div className="space-y-3 px-3 py-4">
          {messages.map((m, i) => (
            <div
              key={m.text}
              className={`sf-pop flex ${m.from === "customer" ? "justify-end" : "justify-start"}`}
              style={{ animationDelay: `${0.4 + i * 0.9}s` }}
            >
              <p
                className={`max-w-[82%] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow-sm ${
                  m.from === "customer"
                    ? "rounded-br-sm bg-[#CFE4FF] text-gray-900"
                    : "rounded-bl-sm bg-white text-gray-800"
                }`}
              >
                {m.text}
              </p>
            </div>
          ))}
          <div
            className="sf-pop flex items-center gap-1 pl-2"
            style={{ animationDelay: "4.2s" }}
            aria-hidden="true"
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="sf-pulse h-1.5 w-1.5 rounded-full bg-gray-400"
                style={{ animationDelay: `${d * 0.2}s` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-gray-200 bg-white px-3 py-2">
          <span className="flex-1 rounded-full bg-gray-100 px-3 py-1.5 text-[12px] text-gray-400">
            Nhập tin nhắn...
          </span>
          <span className="h-7 w-7 rounded-full bg-[#0068FF]" />
        </div>
      </div>
    </MockupShell>
  );
}
