import React from "react";
import { NAV_MENU } from "@/constants/menu";
import DesktopHeaderNavbarItem from "./DesktopHeaderNavbarItem";

const DesktopHeaderNavbar = () => {
  return (
    <ul className="hidden items-center gap-4 lg:flex lg:gap-6 xl:gap-10">
      {NAV_MENU.map((menu) => (
        <DesktopHeaderNavbarItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default DesktopHeaderNavbar;
