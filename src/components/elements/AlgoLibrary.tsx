"use client"

import { useState } from "react";
import type { AlgoGroup, SelectedAlgo } from "@/src/types/algorithm";
import AlgoSection from "./AlgoSection";
import AlgoritmDetails from "./AlgoritmDetails";
import PageHeader from "./PageHeader";

interface Props {
  title: string;
  subtitle: string;
  groups: AlgoGroup[];
}

/** Shared body of the Cross, F2L, OLL and PLL pages. */
const AlgoLibrary = ({ title, subtitle, groups }: Props) => {
  const [selected, setSelected] = useState<SelectedAlgo | null>(null);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title={title} subtitle={subtitle} />

      <div className="space-y-4">
        {groups.map((group, index) => (
          <AlgoSection
            key={group.title}
            group={group}
            item={index}
            defaultOpen={groups.length === 1}
            onSelect={setSelected}
          />
        ))}
      </div>

      {selected && (
        <AlgoritmDetails algoritmData={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default AlgoLibrary;
