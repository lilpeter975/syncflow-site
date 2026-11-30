import type { Metadata } from "next";
import { JsonLd, breadcrumbLd, graph } from "@/lib/jsonld";
import { viAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Về SyncFlow — Pete Nguyễn Và Dịch Vụ Tự Động Hoá AI",
  description:
    "SyncFlow do Pete Nguyễn sở hữu và vận hành tại TP. Hồ Chí Minh: setup tự động hoá bằng AI cho doanh nghiệp nhỏ Việt Nam, từ báo cáo bán hàng đến chatbot Zalo.",
  alternates: viAlternates("/about"),
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            url: "https://syncflow.vn/about/",
            name: "Về SyncFlow",
            inLanguage: "vi-VN",
            about: { "@id": "https://syncflow.vn/#org" },
            mainEntity: { "@id": "https://syncflow.vn/#pete" },
          },
          breadcrumbLd([["Về SyncFlow", "/about"]]),
        )}
      />
      {children}
    </>
  );
}
