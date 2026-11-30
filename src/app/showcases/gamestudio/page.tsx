import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "GameStudio — Operations Automation Case Study",
  description:
    "Công ty gaming tự động hoá vận hành: meeting notes, Jira monitoring, game config management.",
};

export default function Page() {
  return <CaseLayout data={getCase("gamestudio")} />;
}
