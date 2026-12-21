"use client";

import dynamic from "next/dynamic";

// The cube library is large, so the homepage loads it after its own content.
const HeroCube = dynamic(() => import("./CubePlayer"), {
  ssr: false,
  loading: () => (
    <div className="space-y-4">
      <div className="mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center rounded-xl border border-line bg-inset text-sm text-muted">
        Loading cube…
      </div>
      <div className="h-11" />
    </div>
  ),
});

export default HeroCube;
