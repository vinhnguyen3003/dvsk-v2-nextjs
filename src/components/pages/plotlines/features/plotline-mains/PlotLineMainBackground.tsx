import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import React from "react";

const PlotLineMainBackground = () => {
  return (
    <div className="absolute h-full w-full">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/stories/story-main-bg.png`}
        alt="main-bg"
        fill
        objectFit="cover"
        className="-z-10"
      />
      <div className="-z-0 h-full w-full bg-[radial-gradient(84.96%_97.73%_at_48.46%_2.27%,#000500_22.94%,rgba(0,5,0,0.1)_100%)]" />
    </div>
  );
};

export default PlotLineMainBackground;
