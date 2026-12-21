import data from "@/src/data/cross.json";
import AlgoLibrary from "../elements/AlgoLibrary";

const CrossPage = () => (
  <AlgoLibrary title="Cross" subtitle="Cross movement patterns" groups={data.data} />
);

export default CrossPage;
