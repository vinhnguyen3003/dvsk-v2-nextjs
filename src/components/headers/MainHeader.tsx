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
      className="bg-cover bg-center h-20 w-screen relative"
    >
      <div>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
          alt="logo"
          width={32}
          height={20}
          className="absolute top-0 left-0"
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
      <div className="container h-full px-6 lg:px-0 flex items-center justify-between">
        <div className="md:h-full h-14">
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
