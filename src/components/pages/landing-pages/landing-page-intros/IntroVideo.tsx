import React from "react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const IntroVideo = () => {
  return (
    <div>
      <video
        autoPlay
        playsInline
        loop
        muted
        className="h-[600px] w-full object-cover md:h-auto"
        src={`${GET_STATIC_IMAGE_URL}/assets/videos/3d-character-perspective.mp4`}
      ></video>
    </div>
  );
};

export default IntroVideo;
