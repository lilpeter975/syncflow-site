import MockupShell from "./MockupShell";

export default function TelegramAssistant({ className = "" }: { className?: string }) {
  const bot = "rounded-2xl rounded-tl-sm bg-[#182533] text-gray-100";
  return (
    <MockupShell className={`max-w-[400px] ${className}`}>
      <div className="sf-float overflow-hidden rounded-2xl border border-white/10 bg-[#0E1621] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b border-white/5 bg-[#17212B] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-primary text-sm font-bold text-white">
            AI
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight text-white">Trợ lý AI</p>
            <p className="text-[11px] text-sky-300/80">luôn sẵn sàng</p>
          </div>
        </div>
        <div className="space-y-3 p-4 text-[13px] leading-snug">
          <div className={`sf-pop max-w-[88%] p-3 ${bot}`} style={{ animationDelay: "0.3s" }}>
            <p className="font-semibold text-white">Bản tin sáng</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-gray-300">
              <li>3 đơn hàng mới cần xác nhận</li>
              <li>Nhắc việc: 10:00 họp với nhà cung cấp</li>
              <li>Hạn gửi báo giá: 17:00 hôm nay</li>
            </ul>
          </div>
          <div className="sf-pop flex justify-end" style={{ animationDelay: "1.3s" }}>
            <p className="max-w-[88%] break-all rounded-2xl rounded-br-sm bg-[#2B5278] px-3 py-2 text-white">
              Tóm tắt giúp mình: example.com/bao-cao-thi-truong
            </p>
          </div>
          <div className={`sf-pop max-w-[88%] p-3 ${bot}`} style={{ animationDelay: "2.2s" }}>
            <p className="font-semibold text-white">Tóm tắt 3 ý chính</p>
            <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-gray-300">
              <li>Khách mua sắm ngày càng ưu tiên giao nhanh.</li>
              <li>Chat là kênh được dùng nhiều để hỏi trước khi mua.</li>
              <li>Nên chuẩn bị sẵn câu trả lời cho các câu hỏi thường gặp.</li>
            </ol>
          </div>
          <div className="sf-pop flex justify-end" style={{ animationDelay: "3.2s" }}>
            <p className="rounded-2xl rounded-br-sm bg-[#2B5278] px-3 py-2 text-white">
              Nhắc mình gọi nhà cung cấp lúc 14:00
            </p>
          </div>
          <div className={`sf-pop inline-block p-3 ${bot}`} style={{ animationDelay: "4s" }}>
            Đã đặt nhắc việc lúc 14:00.
          </div>
        </div>
      </div>
    </MockupShell>
  );
}
