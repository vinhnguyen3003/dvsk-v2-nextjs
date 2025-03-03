import React from "react";
import LandingPageBanner from "./landing-page-banners/LandingPageBanner";
import LandingPageIntro from "./landing-page-intros/LandingPageIntro";
import LandingPageRecruitment from "./landing-page-recruitment/LandingPageRecruitment";
import LandingPageInfoCard from "./landing-page-info-cards/LandingPageInfoCard";

const LandingPage = () => {
  return (
    <div className="-mt-1 overflow-hidden">
      <LandingPageBanner />
      <LandingPageIntro />
      <LandingPageRecruitment />
      <LandingPageInfoCard />
    </div>
  );
};

export default LandingPage;
