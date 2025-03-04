import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const BannerCloudMarquee = () => {
  return (
    <div className="absolute -right-[10%] bottom-0 z-[1] h-[50vh] overflow-hidden md:h-[1800px]">
      <div className="flex w-[180vw] rotate-12 items-center">
        <div className="relative h-[200px] w-full animate-slideX md:h-[800px]">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud1.png`}
            alt="cloud"
            width={1080}
            height={820}
            className="absolute left-[5%] top-0 h-auto w-[220px] md:w-[1080px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud4.png`}
            alt="cloud"
            width={700}
            height={400}
            className="absolute right-[24%] top-[40%] h-auto w-[140px] md:w-[700px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud5.png`}
            alt="cloud"
            width={480}
            height={270}
            className="absolute right-0 top-[50%] h-auto w-[90px] md:w-[700px]"
          />
        </div>
        <div className="relative h-[200px] w-full animate-slideX md:h-[800px]">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud1.png`}
            alt="cloud"
            width={1080}
            height={820}
            className="absolute left-[5%] top-0 h-auto w-[220px] md:w-[1080px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud4.png`}
            alt="cloud"
            width={700}
            height={400}
            className="absolute right-[24%] top-[40%] h-auto w-[140px] md:w-[700px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud5.png`}
            alt="cloud"
            width={480}
            height={270}
            className="absolute right-0 top-[50%] h-auto w-[90px] md:w-[700px]"
          />
        </div>
      </div>
      <div className="flex w-[180vw] rotate-12 items-center">
        <div className="relative h-[200px] w-full animate-slideX md:h-[800px]">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud2.png`}
            alt="cloud"
            width={1200}
            height={700}
            className="absolute left-[5%] top-0 h-auto w-[220px] md:w-[1200px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud3.png`}
            alt="cloud"
            width={880}
            height={560}
            className="absolute right-0 top-0 h-auto w-[120px] md:w-[880px]"
          />
        </div>
        <div className="relative h-[200px] w-full animate-slideX md:h-[800px]">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud2.png`}
            alt="cloud"
            width={1200}
            height={700}
            className="absolute left-[5%] top-0 h-auto w-[220px] md:w-[1200px]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud3.png`}
            alt="cloud"
            width={880}
            height={560}
            className="absolute right-0 top-0 h-auto w-[120px] md:w-[880px]"
          />
        </div>
      </div>
    </div>
  );
};

export default BannerCloudMarquee;
