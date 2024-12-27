import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeRoutesTime from "./HomeRoutesTime";
import HomeRoutesContent from "./HomeRoutesContent";

const HomeRoutes = () => {
  return (
    <div className="relative flex h-full items-center justify-center bg-whiteBase py-20 md:py-40">
      <Image
        alt="quarter-right"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/quarter-right-blur.png`}
        width={500}
        height={500}
        className="absolute right-0"
      />

      <Image
        alt="quarter-right"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/quarter-left-blur.png`}
        width={500}
        height={500}
        className="absolute bottom-0 left-0"
      />
      <div className="relative h-full w-full px-4 md:px-6">
        <div className="mb-8 w-full text-center md:mb-16">
          <TitleTag>
            <p>Lộ trình ra mắt</p>
          </TitleTag>
        </div>

        <HomeRoutesTime />
        <HomeRoutesContent />
      </div>
    </div>
  );
};

export default HomeRoutes;
