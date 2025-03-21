import React from "react";
import RoadmapIntro from "./RoadmapIntro";
import DesktopRoadmap from "./desktops/DesktopRoadmap";
import MobileRoadmap from "./mobiles/MobileRoadmap";
import ClockedRoadmapDisplay from "./ClockedRoadmapDisplay";

const LandingPageRoadmap = () => {
  return (
    <div className="bg-whiteBase">
      <div className="container py-16 lg:py-24">
        <RoadmapIntro />
        <DesktopRoadmap />
        <MobileRoadmap />
        <div className="my-32 flex flex-col items-center gap-36 lg:my-52 lg:gap-[280px]">
          <ClockedRoadmapDisplay year="2027" />
          <ClockedRoadmapDisplay year="2028" />
        </div>
      </div>
    </div>
  );
};

export default LandingPageRoadmap;
