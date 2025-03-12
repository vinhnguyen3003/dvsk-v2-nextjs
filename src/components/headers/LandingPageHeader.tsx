import React from "react";
import MainLogo from "../brands/MainLogo";
import LandingPageHeaderNavbar from "./desktops/landing-page-navbars/LandingPageHeaderNavbar";
import LandingPageSidebarMenu from "./mobiles/landing-page-sidebar-menus/LandingPageSidebarMenu";

const LandingPageHeader = () => {
  return (
    <div className="relative z-50 h-16 w-full bg-[#88BEFA] pt-6 md:h-20">
      <div className="container relative z-10 flex h-full items-center justify-between gap-10 px-6 md:justify-center lg:px-0">
        <div className="h-14 max-w-14 md:h-full">
          <MainLogo />
        </div>
        <LandingPageHeaderNavbar />
        <LandingPageSidebarMenu />
      </div>
    </div>
  );
};

export default LandingPageHeader;
