"use client";

import { useEffect, useRef } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import type { SelectedAlgo } from "@/src/types/algorithm";
import { formatAlgorithm } from "@/src/utils/formatAlgorithm";
import CubePlayer from "./CubePlayer";

interface Props {
  algoritmData: SelectedAlgo;
  onClose: () => void;
}

const AlgoritmDetails = ({ algoritmData, onClose }: Props) => {
  const { name, title, img, imgages, algo } = algoritmData;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);

  // showModal supplies focus containment, Escape and focus restoration.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  const shape = imgages?.shape ?? img;
  const images = [
    { label: "Shape", src: shape },
    { label: "Algorithm Form", src: imgages?.forAlgo },
  ].filter((image): image is { label: string; src: string } => !!image.src);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-name"
      onClose={onClose}
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        // Require the press to start on the backdrop, so dragging the cube out never closes it.
        if (e.target === e.currentTarget && pressedBackdrop.current) e.currentTarget.close();
      }}
      className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl border border-line bg-surface text-fg shadow-raised backdrop:bg-black/70"
    >
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-4 sm:px-6">
        <div>
          <h2 id="case-name" className="text-xl font-bold sm:text-2xl">{name}</h2>
          <p className="text-sm text-muted">{title}</p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-inset text-xl transition-colors hover:text-accent"
        >
          <IoClose aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 md:grid-cols-2">
        <CubePlayer algo={algo} />

        {/* Info Panel */}
        <div className="space-y-4">
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {images.map((image) => (
                <figure key={image.label} className="rounded-xl bg-inset p-3">
                  <figcaption className="mb-2 text-xs text-muted">{image.label}</figcaption>
                  <Image src={image.src} alt="" width={200} height={200} className="mx-auto" />
                </figure>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-inset p-4 text-sm">
            <p className="mb-1 text-muted">To Make Shape (Scramble)</p>
            <p className="break-words font-mono text-base text-setup">{formatAlgorithm(algo.toMake)}</p>
          </div>

          <div className="rounded-xl bg-inset p-4 text-sm">
            <p className="mb-1 text-muted">To Complete (Solve)</p>
            <p className="break-words font-mono text-base text-solve">{formatAlgorithm(algo.toComplete)}</p>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default AlgoritmDetails;
