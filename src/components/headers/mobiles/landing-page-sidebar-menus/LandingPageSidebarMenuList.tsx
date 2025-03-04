import React from "react";
import { NAV_MENU } from "@/constants/menu";
import LandingPageSidebarMenuItem from "./LandingPageSidebarMenuItem";

const LandingPageSidebarMenuList = () => {
  return (
    <ul className="mt-10 inline-flex flex-col items-center gap-6 px-4">
      {NAV_MENU.map((menu) => (
        <LandingPageSidebarMenuItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default LandingPageSidebarMenuList;
