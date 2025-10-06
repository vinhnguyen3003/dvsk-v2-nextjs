"use client";

import { useEffect, useState } from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import MainLogo from "../brands/MainLogo";
import DesktopHeaderNavbar from "./desktops/navbars/DesktopHeaderNavbar";
import MobileSidebarMenu from "./mobiles/sidebar-menus/MobileSidebarMenu";
import ConnectWalletBtn from "./tools/ConnectWalletBtn";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import ProfileBtn from "./tools/ProfileBtn";
// import ProfileBtn from "./tools/ProfileBtn";

const MainHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/header-bg.png)`,
      }}
      className={cn(
        "fixed top-0 z-50 h-16 w-full bg-cover bg-center transition-all duration-300 2xl:max-w-[1920px]",
        isScrolled ? "shadow-md md:h-14" : "md:h-20",
      )}
    >
      <div className="relative z-[99] flex h-full justify-between gap-4 px-4 lg:container md:px-6 lg:px-0 xl:px-6">
        <div className="flex h-14 md:h-full">
          <MainLogo />
        </div>
        <DesktopHeaderNavbar />
        <div className="flex items-center gap-4">
          {isLoggedIn ? <ProfileBtn /> : <ConnectWalletBtn />}
          <MobileSidebarMenu />
        </div>
      </div>
    </div>
  );
};

export default MainHeader;
