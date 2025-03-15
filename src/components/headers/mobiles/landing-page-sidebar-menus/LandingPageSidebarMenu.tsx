"use client";

import React from "react";
import { Menu } from "lucide-react";
import { useMediaQuery } from "react-responsive";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/Drawer";
import { MEDIA_QUERY } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import LandingPageSidebarMenuList from "./LandingPageSidebarMenuList";
import LandingPageSidebarMenuHeader from "./LandingPageSidebarMenuHeader";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const LandingPageSidebarMenu = () => {
  const { setHeaderProps } = useBoundActions();
  const isOpen = useAppSelector((state) => state.header.isOpenSidebarMenu);
  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });
  const [mounted] = useCheckHydrationMismatch();

  const handleChangeDrawer = (status: boolean) => {
    setHeaderProps({ isOpenSidebarMenu: status });
  };
  if (isTablet || !mounted) return null;

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={handleChangeDrawer}>
      <DrawerTrigger asChild>
        <span className="inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-[#6B0E01] hover:opacity-85 md:hidden">
          <Menu className="h-7 w-7 text-[#DED38B]" />
        </span>
      </DrawerTrigger>
      <DrawerContent className="flex h-full w-full flex-col rounded-none bg-white pt-6">
        <DrawerTitle />
        <LandingPageSidebarMenuHeader />
        <div className="flex flex-1 justify-center overflow-y-auto overflow-x-hidden pb-10">
          <LandingPageSidebarMenuList />
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default LandingPageSidebarMenu;
