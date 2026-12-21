"use client";

import { useState } from "react";
import type { AlgoCase } from "@/src/types/algorithm";
import { expandAlgorithm } from "@/src/utils/expandAlgorithm";
import { CubeViewer } from "./CubeViewer";

/** A cube set up in the given case, with Play and Reset controls. */
const CubePlayer = ({ algo }: { algo: AlgoCase["algo"] }) => {
  const [replayKey, setReplayKey] = useState(0);
  const [playKey, setPlayKey] = useState(0);

  return (
    <div className="space-y-4">
      <CubeViewer
        scramble={`x2 ${algo.toMake.join(" ")}`}
        solve={expandAlgorithm(algo.toComplete).join(" ")}
        replayKey={replayKey}
        playKey={playKey}
      />
      <div className="flex justify-center gap-3">
        <button type="button" onClick={() => setPlayKey((k) => k + 1)} className="btn btn-primary min-w-24">
          Play
        </button>
        <button type="button" onClick={() => setReplayKey((k) => k + 1)} className="btn min-w-24">
          Reset
        </button>
      </div>
    </div>
  );
};

export default CubePlayer;
