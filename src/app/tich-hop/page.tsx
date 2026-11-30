import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { integrations } from "./data";

export const metadata: Metadata = {
  title: "Tích Hợp — Zalo, Telegram, Haravan, Shopee, Jira",
  description:
    "SyncFlow kết nối AI với Zalo OA, Telegram, Haravan, Shopee và Jira để tự động hoá bán hàng, chăm sóc khách và quản lý công việc.",
};

export default function IntegrationsPage() {
  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Tích hợp"
            title="Kết Nối Với Những Công Cụ Bạn Đang Dùng"
            description="Không cần đổi phần mềm. Chúng tôi gắn tự động hoá vào các nền tảng doanh nghiệp bạn đã quen thuộc."
            light
          />
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map((item) => (
              <Link
                key={item.slug}
                href={`/tich-hop/${item.slug}`}
                className="block p-6 rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                <span className="inline-block mt-4 text-primary font-semibold text-sm">
                  Xem chi tiết →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Công cụ của bạn chưa có trong danh sách?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Hãy cho chúng tôi biết bạn đang dùng gì. Chúng tôi sẽ tư vấn hướng kết nối phù hợp.
          </p>
          <CTAButton href="/contact" variant="primary" size="lg">
            Liên Hệ Tư Vấn
          </CTAButton>
        </div>
      </section>
    </>
  );
}
