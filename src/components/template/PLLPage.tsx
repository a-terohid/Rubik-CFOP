import data from "@/src/data/PLL.json";
import AlgoLibrary from "../elements/AlgoLibrary";

const PLLPage = () => (
  <AlgoLibrary title="PLL" subtitle="Permutation of Last Layer Algorithms" groups={data.data} />
);

export default PLLPage;
