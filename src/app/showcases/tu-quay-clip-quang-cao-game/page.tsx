import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Tự Quay Clip Quảng Cáo Game — Case Study",
  description:
    "Tự động quay clip gameplay để làm quảng cáo, không cần người ngồi quay màn hình.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/tu-quay-clip-quang-cao-game"]]), articleLd("/showcases/tu-quay-clip-quang-cao-game", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("tu-quay-clip-quang-cao-game")} />
    </>
  );
}
