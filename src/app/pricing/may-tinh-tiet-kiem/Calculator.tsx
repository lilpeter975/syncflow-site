"use client";

import { useState } from "react";
import CTAButton from "@/components/CTAButton";

const WORK_HOURS_PER_MONTH = 176; // 22 ngày x 8 giờ
const DAYS_PER_MONTH = 30;
const WEEKS_PER_MONTH = 4.33;

function num(v: string) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function NumberField({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-900 mb-2">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {suffix && <span className="text-sm text-gray-500 whitespace-nowrap">{suffix}</span>}
      </div>
    </label>
  );
}

function suggestPackage(hours: number) {
  if (hours < 40) return { name: "Starter", reason: "Khối lượng việc lặp lại ở mức vừa, gói Starter đủ để bắt đầu với 1-2 quy trình." };
  if (hours < 120) return { name: "Growth", reason: "Khối lượng việc lớn và trải trên nhiều kênh, gói Growth có nhiều quy trình tự động hoá hơn." };
  return { name: "Enterprise", reason: "Khối lượng việc rất lớn, nên cân nhắc giải pháp tuỳ chỉnh toàn diện." };
}

export default function Calculator() {
  const [orders, setOrders] = useState("30");
  const [posts, setPosts] = useState("7");
  const [messages, setMessages] = useState("50");
  const [salary, setSalary] = useState("10000000");

  const [minOrder, setMinOrder] = useState("5");
  const [minPost, setMinPost] = useState("30");
  const [minMessage, setMinMessage] = useState("2");
  const [rate, setRate] = useState("60");

  const monthlyMinutes =
    num(orders) * num(minOrder) * DAYS_PER_MONTH +
    num(posts) * num(minPost) * WEEKS_PER_MONTH +
    num(messages) * num(minMessage) * DAYS_PER_MONTH;
  const manualHours = monthlyMinutes / 60;
  const savedHours = manualHours * (Math.min(num(rate), 100) / 100);
  const hourlyCost = num(salary) / WORK_HOURS_PER_MONTH;
  const savedCost = savedHours * hourlyCost;
  const pkg = suggestPackage(savedHours);

  return (
    <div className="space-y-12">
      <div className="p-6 rounded-2xl border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Quy mô công việc của bạn</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <NumberField label="Số đơn hàng mỗi ngày" value={orders} onChange={setOrders} suffix="đơn" />
          <NumberField label="Số bài đăng mỗi tuần" value={posts} onChange={setPosts} suffix="bài" />
          <NumberField label="Số tin nhắn khách mỗi ngày" value={messages} onChange={setMessages} suffix="tin" />
          <NumberField label="Lương nhân viên mỗi tháng" value={salary} onChange={setSalary} suffix="VND" />
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-dark-bg text-white">
        <span className="inline-block text-primary font-semibold text-sm tracking-wide uppercase mb-3">
          Kết quả ước tính
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <p className="text-sm text-gray-400">Giờ làm tay mỗi tháng (ước tính)</p>
            <p className="text-3xl font-bold mt-1">{Math.round(manualHours).toLocaleString("vi-VN")} giờ</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Giờ có thể tiết kiệm mỗi tháng (ước tính)</p>
            <p className="text-3xl font-bold mt-1 text-primary">{Math.round(savedHours).toLocaleString("vi-VN")} giờ</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-sm text-gray-400">Chi phí nhân sự có thể tiết kiệm mỗi tháng (ước tính)</p>
            <p className="text-3xl font-bold mt-1 text-primary">{Math.round(savedCost).toLocaleString("vi-VN")} VND</p>
          </div>
        </div>
        <p className="mt-6 text-xs text-gray-400">
          Đây chỉ là ước tính dựa trên các giả định bên dưới, không phải cam kết kết quả. Thực tế phụ thuộc quy trình của từng doanh nghiệp.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-gray-200 bg-gray-50">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Giả định tính toán (bạn có thể chỉnh)</h3>
        <p className="text-sm text-gray-600 mb-6">
          Các con số mặc định dưới đây là giả định để minh hoạ, không phải số liệu đo từ khách hàng. Hãy thay bằng thực tế của bạn.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <NumberField label="Phút xử lý thủ công mỗi đơn" value={minOrder} onChange={setMinOrder} suffix="phút" />
          <NumberField label="Phút soạn và đăng mỗi bài" value={minPost} onChange={setMinPost} suffix="phút" />
          <NumberField label="Phút trả lời mỗi tin nhắn" value={minMessage} onChange={setMinMessage} suffix="phút" />
          <NumberField label="Tỷ lệ công việc có thể tự động hoá" value={rate} onChange={setRate} suffix="%" />
        </div>
        <p className="text-xs text-gray-500 mt-6">
          Cách tính: 1 tháng = 30 ngày hoặc 4,33 tuần; 1 tháng làm việc = 176 giờ (22 ngày x 8 giờ). Giá trị 1 giờ = lương tháng chia 176.
        </p>
      </div>

      <div className="p-8 rounded-2xl border border-primary ring-2 ring-primary text-center">
        <p className="text-sm text-gray-500">Gợi ý gói tham khảo</p>
        <h3 className="text-3xl font-bold text-gray-900 mt-1">{pkg.name}</h3>
        <p className="text-gray-600 mt-3 mb-6">{pkg.reason}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CTAButton href="/contact" variant="primary" size="lg">
            Nhận Tư Vấn Miễn Phí
          </CTAButton>
          <CTAButton href="/pricing" variant="outline" size="lg">
            Xem Bảng Giá
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
