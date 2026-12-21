import type { Metadata } from "next";
import ScramblePage from '@/src/components/template/ScramblePage';

export const metadata: Metadata = {
  title: "Scramble | Rubik CFOP",
  description: "Random 3x3 scrambles with a cube preview, a solve timer and your saved times.",
};

const page = () => {
    return (<ScramblePage />);
};

export default page;