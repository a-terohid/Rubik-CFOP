import data from "@/src/data/OLL.json";
import AlgoLibrary from "../elements/AlgoLibrary";

const OLLPage = () => (
  <AlgoLibrary title="OLL" subtitle="Orientation of Last Layer Algorithms" groups={data.data} />
);

export default OLLPage;
