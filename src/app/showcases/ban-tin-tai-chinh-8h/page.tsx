import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "Bản Tin Tài Chính 8h Sáng Tự Động — Case Study",
  description:
    "Bản tin thị trường và tin tức tự động gửi lúc 8h mỗi sáng vào Telegram, đọc nhanh trước khi bắt đầu ngày làm việc.",
};

export default function Page() {
  return <CaseLayout data={getCase("ban-tin-tai-chinh-8h")} />;
}
