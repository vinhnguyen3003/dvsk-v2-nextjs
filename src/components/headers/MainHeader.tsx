"use client";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import MainLogo from "../brands/MainLogo";
import DesktopHeaderNavbar from "./desktops/navbars/DesktopHeaderNavbar";
import MobileSidebarMenu from "./mobiles/sidebar-menus/MobileSidebarMenu";
import ConnectWalletBtn from "./tools/ConnectWalletBtn";

const MainHeader = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/header-bg.png)`,
      }}
      className="relative z-50 h-16 w-full bg-cover bg-center md:h-20"
    >
      <div className="container relative z-10 flex h-full items-center justify-between gap-4 px-6 lg:px-0">
        <div className="h-14 md:h-full">
          <MainLogo />
        </div>
        <DesktopHeaderNavbar />
        <div className="flex items-center gap-4">
          <ConnectWalletBtn />
          <MobileSidebarMenu />
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
