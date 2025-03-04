import React from "react";
import { X } from "lucide-react";
import MainLogo from "@/components/brands/MainLogo";
import { useBoundActions } from "@/hooks/useBoundActions";

const LandingPageSidebarMenuHeader = () => {
  const { setHeaderProps } = useBoundActions();

  const handleCloseMenu = () => {
    setHeaderProps({ isOpenSidebarMenu: false });
  };

  return (
    <div className="relative flex items-center justify-between px-4 py-2">
      <div className="h-[68px] w-[68px]">
        <MainLogo />
      </div>
      <span className="inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-[#6B0E01] hover:opacity-85">
        <X className="h-7 w-7 text-[#DED38B]" onClick={handleCloseMenu} />
      </span>
    </div>
  );
};

export default LandingPageSidebarMenuHeader;
