import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "MediaHub — Social Media Automation Case Study",
  description:
    "Kênh media World Cup 2026 tự động đăng bài đa kênh, đa ngôn ngữ. Auto-post Telegram, Facebook, X bằng n8n workflow.",
};

export default function Page() {
  return <CaseLayout data={getCase("mediahub")} />;
}
