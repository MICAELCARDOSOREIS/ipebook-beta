"use client";

import dynamic from "next/dynamic";

export const HeroAtmosphere = dynamic(
  () => import("@/components/ThreeHeroScene").then(({ ThreeHeroScene }) => ThreeHeroScene),
  { ssr: false },
);
