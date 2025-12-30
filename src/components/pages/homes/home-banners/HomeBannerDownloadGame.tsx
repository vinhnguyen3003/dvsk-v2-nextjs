import Image from "next/image";
import React from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeBannerDownloadGame = ({
  imageUrl,
  app,
  onClick,
}: {
  imageUrl: string;
  app: string;
  onClick?: () => void;
}) => {
  return (
    <div
      className="relative flex items-center justify-center"
      onClick={onClick}
    >
      <Image
        alt="banner-social"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/bg-banner-social.png`}
        width={114}
        height={68}
        className="h-full w-full"
      />

      <div className="absolute flex w-full items-center justify-between px-3">
        <Image
          alt="box-sign-up"
          src={`${GET_STATIC_IMAGE_URL}/assets/icons/${imageUrl}.svg`}
          width={24}
          height={24}
          className="h-6 w-6"
        />
        <div className="text-[#7F5900]">
          <p className="text-sx">Tải game</p>
          <p className="text-sm font-bold">{app}</p>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerDownloadGame;
