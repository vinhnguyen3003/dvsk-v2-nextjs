import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const BannerCloudMarquee = () => {
  return (
    <div className="absolute -right-[10%] bottom-0 z-[1] h-[1800px]">
      <div className="flex w-[180vw] rotate-12 items-center">
        <div className="relative h-[800px] w-full animate-slideX">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud1.png`}
            alt="cloud"
            width={1080}
            height={820}
            className="absolute left-[5%] top-0"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud4.png`}
            alt="cloud"
            width={700}
            height={400}
            className="absolute right-[24%] top-[30%]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud5.png`}
            alt="cloud"
            width={480}
            height={270}
            className="absolute right-0 top-[50%]"
          />
        </div>
        <div className="relative h-[800px] w-full animate-slideX">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud1.png`}
            alt="cloud"
            width={1080}
            height={820}
            className="absolute left-[5%] top-0"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud4.png`}
            alt="cloud"
            width={700}
            height={400}
            className="absolute right-[24%] top-[30%]"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud5.png`}
            alt="cloud"
            width={480}
            height={270}
            className="absolute right-0 top-[50%]"
          />
        </div>
      </div>
      <div className="flex w-[180vw] rotate-12 items-center">
        <div className="relative h-[800px] w-full animate-slideX">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud2.png`}
            alt="cloud"
            width={1200}
            height={700}
            className="absolute left-[5%] top-0"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud3.png`}
            alt="cloud"
            width={880}
            height={560}
            className="absolute right-0 top-0"
          />
        </div>
        <div className="relative h-[800px] w-full animate-slideX">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud2.png`}
            alt="cloud"
            width={1200}
            height={700}
            className="absolute left-[5%] top-0"
          />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/Cloud3.png`}
            alt="cloud"
            width={880}
            height={560}
            className="absolute right-0 top-0"
          />
        </div>
      </div>
    </div>
  );
};

export default BannerCloudMarquee;
