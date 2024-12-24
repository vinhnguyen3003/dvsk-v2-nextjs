import React from "react";
import { NAV_MENU } from "@/constants/menu";
import MobileSidebarMenuItem from "./MobileSidebarMenuItem";

const MobileSidebarMenuList = () => {
  return (
    <ul className="mt-10 inline-flex flex-col items-start gap-3 px-4">
      {NAV_MENU.map((menu) => (
        <MobileSidebarMenuItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default MobileSidebarMenuList;
