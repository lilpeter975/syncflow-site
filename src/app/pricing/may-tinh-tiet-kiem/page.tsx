import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Máy Tính Tiết Kiệm — Ước Tính Thời Gian Và Chi Phí",
  description:
    "Nhập số đơn, bài đăng, tin nhắn mỗi ngày và mức lương để ước tính số giờ và chi phí có thể tiết kiệm nhờ tự động hoá, kèm gợi ý gói phù hợp.",
};

export default function SavingsCalculatorPage() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Công cụ"
            title="Máy Tính Tiết Kiệm Thời Gian Và Chi Phí"
            description="Nhập quy mô công việc hiện tại để có con số ước tính. Mọi giả định đều hiển thị rõ và bạn có thể tự chỉnh."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Calculator />
        </div>
      </section>
    </>
  );
}
