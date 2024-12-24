import React from "react";
import Image from "next/image";
import PatternButton from "@/components/commons/PatternButton";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const DownloadGameMobileGroupButton = () => {
  return (
    <div className="w-[260px] mx-auto mt-14">
      <div className="flex items-center gap-4">
        <PatternButton className="h-fit flex-1 gap-2">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/apple.svg`}
            alt="icon"
            width={16}
            height={16}
          />
          <div className="flex flex-col text-sm text-[#7F5900]">
            <span>Tải game</span>
            <span className="font-extrabold">Appstore</span>
          </div>
        </PatternButton>
        <PatternButton className="h-fit flex-1">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/chplay.svg`}
            alt="icon"
            width={16}
            height={16}
          />
          <div className="flex flex-col text-sm text-[#7F5900]">
            <span>Tải game</span>
            <span className="font-extrabold">CH Play</span>
          </div>
        </PatternButton>
      </div>
      <PatternButton className="h-fit mt-4 w-full" size="lg">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/icons/apk.svg`}
          alt="icon"
          width={16}
          height={16}
        />
        <div className="flex flex-col text-sm text-[#7F5900]">
          <span>Tải File</span>
          <span className="font-extrabold">APK</span>
        </div>
      </PatternButton>
    </div>
  );
};

export default DownloadGameMobileGroupButton;
