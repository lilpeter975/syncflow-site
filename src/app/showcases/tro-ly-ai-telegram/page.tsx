import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "Trợ Lý AI Trên Telegram Cho Chủ Doanh Nghiệp — Case Study",
  description:
    "Chủ doanh nghiệp dùng trợ lý AI ngay trong Telegram để nhắc việc, tóm tắt nội dung và đọc link thay mình.",
};

export default function Page() {
  return <CaseLayout data={getCase("tro-ly-ai-telegram")} />;
}
