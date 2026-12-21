import type { Metadata } from "next";
import MovementPage from '@/src/components/template/MovementPage';

export const metadata: Metadata = {
  title: "Movement | Rubik CFOP",
  description: "Rubik's Cube notation explained: face, wide, slice and rotation moves with animations.",
};

const page = () => {
    return (<MovementPage />);
};

export default page;