import type { Metadata } from "next";
import FingeringPage from "@/src/components/template/FingeringPage";

export const metadata: Metadata = {
  title: "Fingering | Rubik CFOP",
  description: "Short move sequences for practicing finger tricks on a 3x3 cube.",
};

const page = () => {
    
    return (<FingeringPage />);
};

export default page;