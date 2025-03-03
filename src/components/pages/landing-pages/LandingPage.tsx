import React from "react";
import LandingPageBanner from "./landing-page-banners/LandingPageBanner";
import LandingPageIntro from "./landing-page-intros/LandingPageIntro";
import LandingPageRecruitment from "./landing-page-recruitment/LandingPageRecruitment";
import LandingPageInfoCard from "./landing-page-info-cards/LandingPageInfoCard";
import LandingPageRoadmap from "./landing-page-roadmaps/LandingPageRoadmap";

const LandingPage = () => {
  return (
    <div className="-mt-1 overflow-hidden">
      <LandingPageBanner />
      <LandingPageIntro />
      <LandingPageRecruitment />
      <LandingPageInfoCard />
      <LandingPageRoadmap />
    </div>
  );
};

export default LandingPage;
