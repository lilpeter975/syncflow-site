import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "LinkedIn Tự Đăng Từ Google Sheet — Case Study",
  description:
    "Bài LinkedIn soạn sẵn trong Google Sheet, duyệt xong là tự động đăng lên trang cá nhân.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/linkedin-tu-dang-tu-sheet"]]), articleLd("/showcases/linkedin-tu-dang-tu-sheet", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("linkedin-tu-dang-tu-sheet")} />
    </>
  );
}
