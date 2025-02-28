import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const Banner3dPerspective = () => {
  return (
    <Image
      src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/3d-character.png`}
      alt="3d-character"
      width={1920}
      height={1080}
      className="relative z-[2] h-auto w-[full]"
    />
  );
};

export default Banner3dPerspective;
