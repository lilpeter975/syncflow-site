import type { Metadata } from "next";
import { faqs } from "./data";

export const metadata: Metadata = {
  title: "FAQ — Câu Hỏi Thường Gặp",
  description:
    "Trả lời các câu hỏi thường gặp về dịch vụ AI automation của SyncFlow: giá cả, thời gian setup, bảo mật, tích hợp.",
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
