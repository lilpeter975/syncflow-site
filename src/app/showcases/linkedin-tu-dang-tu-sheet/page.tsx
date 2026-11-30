import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "LinkedIn Tự Đăng Từ Google Sheet — Case Study",
  description:
    "Bài LinkedIn soạn sẵn trong Google Sheet, duyệt xong là tự động đăng lên trang cá nhân.",
};

export default function Page() {
  return <CaseLayout data={getCase("linkedin-tu-dang-tu-sheet")} />;
}
