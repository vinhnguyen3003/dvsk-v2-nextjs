"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import { MEDIA_QUERY } from "@/constants/commons";
import RoadmapThumbnailGrid from "./RoadmapThumbnailGrid";
import { LAUNCHING_ROADMAP_DATA } from "@/constants/landingPage";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const DesktopRoadmap = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });
  const [mounted] = useCheckHydrationMismatch();

  if (!isDesktopLaptop || !mounted) return null;

  return (
    <div className="flex flex-col gap-[200px]">
      <RoadmapThumbnailGrid data={LAUNCHING_ROADMAP_DATA[2025]} />
      <RoadmapThumbnailGrid data={LAUNCHING_ROADMAP_DATA[2026]} />
    </div>
  );
};

export default DesktopRoadmap;
