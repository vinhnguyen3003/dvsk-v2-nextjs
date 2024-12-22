import React from "react";
import { NAV_MENU } from "@/constants/menu";
import MobileSidebarMenuItem from "./MobileSidebarMenuItem";

const MobileSidebarMenuList = () => {
  return (
    <ul className="gap-3 inline-flex items-start flex-col px-4 mt-10">
      {NAV_MENU.map((menu) => (
        <MobileSidebarMenuItem key={menu.name} data={menu} />
      ))}
    </ul>
  );
};

export default MobileSidebarMenuList;
