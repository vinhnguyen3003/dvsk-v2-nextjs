import React from "react";
import Image from "next/image";
import { X } from "lucide-react";
import MainLogo from "@/components/brands/MainLogo";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";

const MobileSidebarMenuHeader = () => {
  const { setHeaderProps } = useBoundActions();

  const handleCloseMenu = () => {
    setHeaderProps({ isOpenSidebarMenu: false });
  };

  return (
    <div className="relative flex items-center justify-between px-4 py-2">
      <div className="h-[68px] w-[68px]">
        <MainLogo />
      </div>
      <X
        className="h-8 w-8 cursor-pointer text-[#DED38B]"
        onClick={handleCloseMenu}
      />

      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
        alt="corner"
        width={32}
        height={20}
        className="absolute left-0 top-0"
      />
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
        alt="corner"
        width={32}
        height={20}
        className="absolute right-0 top-0 rotate-[40deg]"
      />
    </div>
  );
};

export default MobileSidebarMenuHeader;
