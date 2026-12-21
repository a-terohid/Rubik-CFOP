import data from "@/src/data/fingering.json"
import PageHeader from "../elements/PageHeader";

const FingeringPage = () => {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Fingering" subtitle="Short move sequences to drill" />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {data.data.map((algo) => (
          <li key={algo.join(" ")} className="panel px-3 py-5 text-center font-mono">
            {algo.join(" ")}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FingeringPage;
