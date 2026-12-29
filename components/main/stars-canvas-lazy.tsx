"use client";

import dynamic from "next/dynamic";

/**
 * The Three.js starfield is decorative, so load it lazily on the client
 * after the first paint instead of blocking the initial page load.
 */
export const StarsCanvasLazy = dynamic(
  () =>
    import("@/components/main/star-background").then((mod) => mod.StarsCanvas),
  { ssr: false }
);
