"use client";

import { useRef, useState } from "react";
import data from "@/src/data/movementData.json";
import { CubeViewer } from "../elements/CubeViewer";
import PageHeader from "../elements/PageHeader";

type Move = (typeof data.MOVES_DATA)[number];

const groupedMoves = data.MOVES_DATA.reduce<Record<string, Move[]>>((acc, move) => {
  (acc[move.type] ??= []).push(move);
  return acc;
}, {});

const MovementPage = () => {
  const [replayKey, setReplayKey] = useState(0);
  const [active, setActive] = useState<Move | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const select = (move: Move) => {
    setActive(move);
    // Below lg the detail sits above the list, so bring it into view.
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      detailRef.current?.scrollIntoView({ block: "start" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Cube Movement System" subtitle="Interactive cube notation & algorithm reading" />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_440px] lg:gap-10">
        {/* DETAIL */}
        <div ref={detailRef} aria-live="polite" className="scroll-mt-20 lg:sticky lg:top-24 lg:order-last">
          {active ? (
            <div className="panel p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-mono text-4xl font-bold text-accent">{active.symbol}</h2>
                <button type="button" onClick={() => setReplayKey((k) => k + 1)} className="btn">
                  Repeat
                </button>
              </div>

              <p className="mt-3 text-lg font-medium">{active.name}</p>
              <p className="mt-1 text-muted">{active.description}</p>

              <dl className="my-4 flex gap-6 text-sm">
                <div className="flex gap-2">
                  <dt className="text-muted">Axis</dt>
                  <dd>{active.axis}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted">Type</dt>
                  <dd>{active.type}</dd>
                </div>
              </dl>

              <CubeViewer move={active.move} replayKey={replayKey} />
            </div>
          ) : (
            <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-line text-muted lg:h-64">
              Select a move to see it on the cube
            </div>
          )}
        </div>

        {/* MOVE LIST */}
        <div className="space-y-8">
          {Object.entries(groupedMoves).map(([type, moves]) => (
            <section key={type} aria-labelledby={`moves-${type}`}>
              <h2 id={`moves-${type}`} className="mb-3 text-lg font-semibold capitalize">{type}</h2>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
                {moves.map((move) => (
                  <button
                    key={move.symbol}
                    type="button"
                    onClick={() => select(move)}
                    aria-pressed={active?.symbol === move.symbol}
                    aria-label={`${move.symbol}, ${move.name}`}
                    className="btn px-2 font-mono aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
                  >
                    {move.symbol}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovementPage;
