import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import React from "react";

const HomeCharacters = () => {
  return (
    <div className="relative flex h-[1080px] items-center justify-center bg-whiteBase py-20 md:py-40">
      <Image
        alt=""
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-character.png`}
        width={1608}
        height={654}
        className="absolute h-full w-full"
      />
      <Image
        alt=""
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-character-blur.png`}
        width={1608}
        height={654}
        className="absolute top-0 h-full w-full"
      />
      <div className="container relative h-full">
        <div className="mb-8 w-full text-center md:mb-16">
          <TitleTag>
            <p>Nhân vật</p>
          </TitleTag>
        </div>
      </div>
    </div>
  );
};

export default HomeCharacters;
