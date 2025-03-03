"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import { MEDIA_QUERY } from "@/constants/commons";
import RoadmapThumbnailGrid from "./RoadmapThumbnailGrid";

const DesktopRoadmap = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });
  if (!isDesktopLaptop) return null;

  return (
    <div className="flex flex-col gap-[200px]">
      <RoadmapThumbnailGrid />
      <RoadmapThumbnailGrid />
    </div>
  );
};

export default DesktopRoadmap;
