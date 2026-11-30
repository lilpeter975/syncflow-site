import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { integrations, getIntegration } from "../data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getIntegration(slug);
  if (!item) return {};
  return { title: item.title, description: item.description };
}

export default async function IntegrationPage({ params }: Props) {
  const { slug } = await params;
  const item = getIntegration(slug);
  if (!item) notFound();

  return (
    <>
      <section className="bg-dark-bg py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag={`Tích hợp ${item.name}`}
            title={item.title}
            description={item.intro}
            light
          />
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="primary" size="lg">
              Đăng Ký Demo
            </CTAButton>
            <CTAButton href={item.service.href} variant="outline-light" size="lg">
              {item.service.label}
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Tự động hoá"
            title={`Chúng Tôi Tự Động Hoá Gì Với ${item.name}`}
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {item.automations.map((a) => (
              <div
                key={a.title}
                className="p-6 rounded-2xl border border-gray-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">{a.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Muốn biết cách áp dụng cho doanh nghiệp của bạn?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Tìm hiểu thêm về {item.service.label.toLowerCase()} hoặc đặt lịch tư vấn miễn phí.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="primary" size="lg">
              Liên Hệ Tư Vấn
            </CTAButton>
            <CTAButton href="/tich-hop" variant="outline" size="lg">
              Xem Các Tích Hợp Khác
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
