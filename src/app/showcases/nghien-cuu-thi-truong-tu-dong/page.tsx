import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "Nghiên Cứu Thị Trường Tự Động Vào Google Sheet — Case Study",
  description:
    "Tự gom dữ liệu thị trường như danh sách game, sản phẩm của đối thủ vào Google Sheet để so sánh và phân tích.",
};

export default function Page() {
  return <CaseLayout data={getCase("nghien-cuu-thi-truong-tu-dong")} />;
}
