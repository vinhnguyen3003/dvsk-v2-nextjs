"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import { MEDIA_QUERY } from "@/constants/commons";
import RoadmapList from "./RoadmapList";
import { LAUNCHING_ROADMAP_DATA } from "@/constants/landingPage";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const MobileRoadmap = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });
  const [mounted] = useCheckHydrationMismatch();

  if (isDesktopLaptop || !mounted) return null;

  return (
    <div className="flex flex-col gap-16 px-6">
      <RoadmapList data={LAUNCHING_ROADMAP_DATA[2025]} />
      <RoadmapList data={LAUNCHING_ROADMAP_DATA[2026]} />
    </div>
  );
};

export default MobileRoadmap;
