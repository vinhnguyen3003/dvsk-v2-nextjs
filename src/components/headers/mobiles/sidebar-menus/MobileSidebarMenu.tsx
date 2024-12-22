"use client";

import React from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/Drawer";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import MobileSidebarMenuList from "./MobileSidebarMenuList";
import MobileSidebarMenuHeader from "./MobileSidebarMenuHeader";
import DownloadGameMobileGroupButton from "./DownloadGameMobileGroupButton";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";

const MobileSidebarMenu = () => {
  const { setHeaderProps } = useBoundActions();
  const isOpen = useAppSelector((state) => state.header.isOpenSidebarMenu);
  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  const handleChangeDrawer = (status: boolean) => {
    setHeaderProps({ isOpenSidebarMenu: status });
  };

  if (isTablet) return;

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={handleChangeDrawer}>
      <DrawerTrigger asChild>
        <Menu className="w-7 h-7 text-[#DED38B] cursor-pointer" />
      </DrawerTrigger>
      <DrawerContent className="h-full flex flex-col w-full rounded-none bg-gradient-to-b from-[#751000] to-[#000000]">
        <MobileSidebarMenuHeader />
        <div className="flex-1 overflow-y-auto overflow-x-hidden pb-10">
          <MobileSidebarMenuList />
          <DownloadGameMobileGroupButton />
          <div className="my-10 w-[85%] mx-auto h-[2px] bg-gradient-to-r from-white/10 via-[#DED38B] to-white/10" />
          <div className="w-full flex justify-center">
            <Button variant="primary" size="auto" className="w-[180px] ">
              Liên kết ví
            </Button>
          </div>
        </div>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/small-menu-highlighter.svg`}
          alt="logo"
          width={50}
          height={20}
          className="absolute z-[-1] top-[10%] left-[-10px] h-5"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/big-menu-highlighter.svg`}
          alt="logo"
          width={150}
          height={32}
          className="absolute z-[-1] right-[-30px] top-[15%] h-8"
        />
      </DrawerContent>
    </Drawer>
  );
};

export default MobileSidebarMenu;
