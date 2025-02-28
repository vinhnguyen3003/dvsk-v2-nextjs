import React from "react";
import BannerText from "./BannerText";
import Banner3dPerspective from "./Banner3dPerspective";
import BannerCloudMarquee from "./BannerCloudMarquee";

const LandingPageBanner = () => {
  return (
    <div className="relative flex h-[calc(100vh-64px)] w-full flex-col items-center justify-between overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#88BEFA] to-[#BCBCBC] md:h-[2600px]">
      <BannerText />
      <Banner3dPerspective />
      <BannerCloudMarquee />
    </div>
  );
};

export default LandingPageBanner;
