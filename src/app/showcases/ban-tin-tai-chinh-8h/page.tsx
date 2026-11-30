import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Bản Tin Tài Chính 8h Sáng Tự Động — Case Study",
  description:
    "Bản tin thị trường và tin tức tự động gửi lúc 8h mỗi sáng vào Telegram, đọc nhanh trước khi bắt đầu ngày làm việc.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/ban-tin-tai-chinh-8h"]]), articleLd("/showcases/ban-tin-tai-chinh-8h", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("ban-tin-tai-chinh-8h")} />
    </>
  );
}
