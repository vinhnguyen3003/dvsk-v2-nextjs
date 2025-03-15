"use client";

import React from "react";
import { Menu } from "lucide-react";
import Image from "next/image";

import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/Drawer";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import MobileSidebarMenuList from "./MobileSidebarMenuList";
import MobileSidebarMenuHeader from "./MobileSidebarMenuHeader";
import DownloadGameMobileGroupButton from "./DownloadGameMobileGroupButton";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";

const MobileSidebarMenu = () => {
  const { setHeaderProps } = useBoundActions();
  const isOpen = useAppSelector((state) => state.header.isOpenSidebarMenu);

  const handleChangeDrawer = (status: boolean) => {
    setHeaderProps({ isOpenSidebarMenu: status });
  };

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={handleChangeDrawer}>
      <DrawerTrigger asChild>
        <Menu className="h-7 w-7 cursor-pointer text-[#DED38B] lg:hidden" />
      </DrawerTrigger>
      <DrawerContent className="flex h-full w-full flex-col overflow-x-hidden rounded-none bg-gradient-to-b from-[#751000] to-[#000000]">
        <DrawerTitle />
        <MobileSidebarMenuHeader />
        <div className="flex-1 overflow-y-auto pb-16">
          <MobileSidebarMenuList />
          <div className="mx-auto mb-10 mt-16 h-[2px] w-[85%] bg-gradient-to-r from-white/10 via-[#DED38B] to-white/10" />
          <DownloadGameMobileGroupButton />
        </div>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/small-menu-highlighter.svg`}
          alt="logo"
          width={50}
          height={20}
          className="absolute left-[-10px] top-[10%] z-[-1] h-5"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/big-menu-highlighter.svg`}
          alt="logo"
          width={150}
          height={32}
          className="absolute right-[-30px] top-[15%] z-[-1] h-8"
        />
      </DrawerContent>
    </Drawer>
  );
};

export default MobileSidebarMenu;
