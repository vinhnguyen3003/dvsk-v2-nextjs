import React from "react";
import RoadmapIntro from "./RoadmapIntro";
import DesktopRoadmap from "./desktops/DesktopRoadmap";
import MobileRoadmap from "./mobiles/MobileRoadmap";
import ClockedRoadmapDisplay from "./ClockedRoadmapDisplay";

const LandingPageRoadmap = () => {
  return (
    <div className="bg-whiteBase">
      <div className="container py-24">
        <RoadmapIntro />
        <DesktopRoadmap />
        <MobileRoadmap />
        <ClockedRoadmapDisplay />
      </div>
    </div>
  );
};

export default LandingPageRoadmap;
