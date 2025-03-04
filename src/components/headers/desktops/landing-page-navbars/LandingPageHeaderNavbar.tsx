import React from "react";
import { NAV_MENU } from "@/constants/menu";
import LandingPageHeaderNavbarItem from "./LandingPageHeaderNavbarItem";

const LandingPageHeaderNavbar = () => {
  return (
    <ul className="hidden items-center gap-4 md:flex lg:gap-10">
      {NAV_MENU.map((menu) => (
        <LandingPageHeaderNavbarItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default LandingPageHeaderNavbar;
