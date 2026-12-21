import data from "@/src/data/F2L.json";
import AlgoLibrary from "../elements/AlgoLibrary";

const F2LPage = () => (
  <AlgoLibrary title="F2L" subtitle="First Two Layers Algorithms" groups={data.data} />
);

export default F2LPage;
