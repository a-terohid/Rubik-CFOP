import type { Metadata } from "next";
import CrossPage from "@/src/components/template/CrossPage";

export const metadata: Metadata = {
  title: "Cross | Rubik CFOP",
  description: "Cross cases for the CFOP method, each with its algorithm and an animated 3D cube.",
};

const page = () => {
    return(<CrossPage />)
};

export default page;