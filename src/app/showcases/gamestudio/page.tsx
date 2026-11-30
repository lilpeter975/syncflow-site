import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";
import { JsonLd, graph, breadcrumbLd, articleLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "GameStudio — Operations Automation Case Study",
  description:
    "Công ty gaming tự động hoá vận hành: meeting notes, Jira monitoring, game config management.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={graph(breadcrumbLd([["Case study", "/showcases"], [String(metadata.title), "/showcases/gamestudio"]]), articleLd("/showcases/gamestudio", String(metadata.title), String(metadata.description)))} />
      <CaseLayout data={getCase("gamestudio")} />
    </>
  );
}
