import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Báo Cáo Vận Hành 9h Sáng Cho Công Ty Game — Case Study",
  description:
    "Công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng trong group Telegram: doanh thu theo game, theo đối tác và cảnh báo bất thường.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/bao-cao-9h-cong-ty-game"]]), articleLd("/showcases/bao-cao-9h-cong-ty-game", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("bao-cao-9h-cong-ty-game")} />
    </>
  );
}
