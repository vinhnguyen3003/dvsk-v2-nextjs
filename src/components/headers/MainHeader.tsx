import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import MainLogo from "../brands/MainLogo";
import DesktopHeaderNavbar from "./desktops/navbars/DesktopHeaderNavbar";
import ConnectWalletBtn from "./tools/ConnectWalletBtn";
import MobileSidebarMenu from "./mobiles/sidebar-menus/MobileSidebarMenu";

const MainHeader = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/header-bg.png)`,
      }}
      className="relative z-50 h-16 w-full bg-cover bg-center md:h-20"
    >
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
          alt="logo"
          width={32}
          height={20}
          className="absolute left-0 top-0"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
          alt="logo"
          width={32}
          height={20}
          className="absolute right-0 top-0 rotate-[40deg]"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
          alt="logo"
          width={32}
          height={20}
          className="absolute bottom-0 left-0 rotate-[-140deg]"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
          alt="logo"
          width={32}
          height={20}
          className="absolute bottom-0 right-0 rotate-180"
        />
      </div>
      <div className="container relative z-10 flex h-full items-center justify-between px-6 lg:px-0">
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
