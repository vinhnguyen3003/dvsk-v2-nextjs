import React from "react";
import BannerText from "./BannerText";
import Banner3dPerspective from "./Banner3dPerspective";
import BannerCloudMarquee from "./BannerCloudMarquee";

const LandingPageBanner = () => {
  return (
    <div className="relative flex h-[2600px] w-full flex-col items-center justify-between bg-gradient-to-b from-[#88BEFA] to-[#BCBCBC]">
      <BannerText />
      <Banner3dPerspective />
      <BannerCloudMarquee />
    </div>
  );
};

export default LandingPageBanner;
