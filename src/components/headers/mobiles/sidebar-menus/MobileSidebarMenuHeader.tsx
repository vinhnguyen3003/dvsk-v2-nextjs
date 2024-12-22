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
    <div className="flex relative py-2 px-4 justify-between items-center">
      <div className="w-[68px] h-[68px]">
        <MainLogo />
      </div>
      <X
        className="w-8 h-8 text-[#DED38B] cursor-pointer"
        onClick={handleCloseMenu}
      />

      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/header-corner.svg`}
        alt="corner"
        width={32}
        height={20}
        className="absolute top-0 left-0"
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
