"use client";

import { useMemo } from "react";
import HomeRoadmapContentItem from "./HomeRoadmapContentItem";
import { DEVELOPMENT_ROADMAP } from "@/constants/roadmap";
import { useAppSelector } from "@/hooks/store";

const HomeRoadmapContent = () => {
  const selectedTimeline = useAppSelector(
    (state) => state.home.selectedTimelime,
  );
  const byYearRoadmapData = useMemo(() => {
    return DEVELOPMENT_ROADMAP[selectedTimeline] || [];
  }, [selectedTimeline]);

  return (
    <div className="grid w-full grid-cols-2 items-center justify-center gap-4 md:gap-12 lg:grid-cols-4">
      {byYearRoadmapData.map((data, index) => {
        return (
          <HomeRoadmapContentItem key={index} data={data} indexItem={index} />
        );
      })}
    </div>
  );
};

export default HomeRoadmapContent;
