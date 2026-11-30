import type { Metadata } from "next";
import CaseLayout from "@/components/showcase/CaseLayout";
import { getCase } from "@/components/showcase/cases";

export const metadata: Metadata = {
  title: "Báo Cáo Vận Hành 9h Sáng Cho Công Ty Game — Case Study",
  description:
    "Công ty game nhận báo cáo vận hành tự động lúc 9h mỗi sáng trong group Telegram: doanh thu theo game, theo đối tác và cảnh báo bất thường.",
};

export default function Page() {
  return <CaseLayout data={getCase("bao-cao-9h-cong-ty-game")} />;
}
