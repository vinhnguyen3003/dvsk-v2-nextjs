import React from "react";
import LandingPageBanner from "./landing-page-banners/LandingPageBanner";
import LandingPageIntro from "./landing-page-intros/LandingPageIntro";

const LandingPage = () => {
  return (
    <div className="-mt-1 overflow-hidden">
      <LandingPageBanner />
      <LandingPageIntro />
    </div>
  );
};

export default LandingPage;
