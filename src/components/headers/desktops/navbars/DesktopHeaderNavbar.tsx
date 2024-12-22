import React from "react";
import { NAV_MENU } from "@/constants/menu";
import DesktopHeaderNavbarItem from "./DesktopHeaderNavbarItem";

const DesktopHeaderNavbar = () => {
  return (
    <ul className="hidden gap-4 lg:gap-10 items-center md:flex">
      {NAV_MENU.map((menu) => (
        <DesktopHeaderNavbarItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default DesktopHeaderNavbar;
