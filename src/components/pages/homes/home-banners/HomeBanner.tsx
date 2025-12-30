import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeBannerInfo from "./HomeBannerInfo";
import HomeBannerNotice from "./HomeBannerNotice";

const HomeBanner = () => {
  return (
    <div className="relative h-[1080px] w-full">
      <div className="absolute bottom-0 left-0 z-[3] h-full w-full bg-gradient-to-b from-transparent to-[#000000]" />
      <Image
        alt="banner-dvsk"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner_dvsk.png`}
        width={1920}
        height={1080}
        className="absolute h-full w-full object-cover"
      />
      <div className="absolute left-1/2 top-[25%] z-10 flex w-full -translate-x-1/2 flex-col items-center justify-center gap-2">
        <Image
          alt="banner-title"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner_title.png`}
          width={790}
          height={100}
          className="w-full max-w-[326px] object-contain lg:max-w-[790px]"
        />

        <Image
          alt="banner-nft"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner_nft.png`}
          width={790}
          height={100}
          className="w-full max-w-[326px] object-contain lg:max-w-[790px]"
        />
      </div>

      <HomeBannerInfo />
      <HomeBannerNotice />
    </div>
  );
};

export default HomeBanner;
