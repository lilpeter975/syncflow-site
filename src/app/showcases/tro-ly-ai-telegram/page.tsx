import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Trợ Lý AI Trên Telegram Cho Chủ Doanh Nghiệp — Case Study",
  description:
    "Chủ doanh nghiệp dùng trợ lý AI ngay trong Telegram để nhắc việc, tóm tắt nội dung và đọc link thay mình.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/tro-ly-ai-telegram"]]), articleLd("/showcases/tro-ly-ai-telegram", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("tro-ly-ai-telegram")} />
    </>
  );
}
