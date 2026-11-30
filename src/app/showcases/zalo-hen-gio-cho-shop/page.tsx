import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Zalo Hẹn Giờ Tự Đăng 9h Sáng Cho Shop — Case Study",
  description:
    "Shop hẹn giờ sẵn các bài Zalo, mỗi sáng 9h bài tự động được đăng.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/zalo-hen-gio-cho-shop"]]), articleLd("/showcases/zalo-hen-gio-cho-shop", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("zalo-hen-gio-cho-shop")} />
    </>
  );
}
