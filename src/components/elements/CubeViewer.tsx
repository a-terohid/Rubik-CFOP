"use client";

import { TwistyPlayer } from "cubing/twisty";
import { useEffect, useRef } from "react";

type Props = {
  move?: string;
  solve?: string;
  scramble?: string;
  visualization ?: "2D" | "3D";
  replayKey?: number;
  playKey?: number;
};

export const CubeViewer = ({
  move,
  solve,
  scramble,
  replayKey,
  visualization,
  playKey,
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<TwistyPlayer | null>(null);

  /* ---------- init / reset ---------- */
  useEffect(() => {
    if (!containerRef.current) return;

    const player = new TwistyPlayer({
      puzzle: "3x3x3",
      alg: "",
      visualization: visualization || "3D",
      background: "none",
      controlPanel: "none",
      experimentalSetupAlg: scramble || "x2",
    });

    // The player defaults to a fixed size; make it follow its container.
    player.style.width = "100%";
    player.style.height = "100%";

    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(player);
    playerRef.current = player;

    return () => {
      player.remove();
      playerRef.current = null;
    };
  }, [scramble, replayKey , visualization]);

  /* ---------- single move mode ---------- */
  useEffect(() => {
    if (!playerRef.current) return;
    if (!move) return;

    playerRef.current.alg = move;
    playerRef.current.play();
  }, [move, replayKey]);

  /* ---------- solve mode ---------- */
  useEffect(() => {
    if (!playerRef.current) return;
    if (!solve) return;
    if (!playKey || playKey === 0) return;

    playerRef.current.alg = solve;
    playerRef.current.play();
  }, [solve, playKey]);

  return (
    <div
      ref={containerRef}
      className="mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center overflow-hidden rounded-xl border border-line bg-inset"
    />
  );
};
