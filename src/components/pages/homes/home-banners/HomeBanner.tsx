import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeBannerInfo from "./HomeBannerInfo";
import HomeBannerNotice from "./HomeBannerNotice";

const HomeBanner = () => {
  return (
    <div className="relative h-[1080px] w-full">
      <div className="absolute bottom-40 left-0 z-[3] h-[420px] w-full bg-gradient-to-b from-transparent to-[#000000] lg:bottom-0" />
      <Image
        alt="banner-dvsk"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner_dvsk_background.png`}
        width={1920}
        height={1080}
        className="h-full max-h-[845px] w-full object-cover lg:max-h-[1080px]"
      />
      <div className="absolute left-1/2 top-[200px] z-10 flex w-full -translate-x-1/2 flex-col items-center justify-center gap-2 lg:top-[100px]">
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

      <Image
        alt="general_1"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/general_1.png`}
        width={568}
        height={765}
        className="absolute bottom-60 left-0 h-[415px] w-[268px] lg:bottom-0 lg:h-auto lg:w-[568px]"
      />

      <Image
        alt="general_2"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/general_2.png`}
        width={581}
        height={588}
        className="absolute bottom-0 left-20 hidden xl:block"
      />

      <Image
        alt="general_4"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/general_4.png`}
        width={845}
        height={621}
        className="absolute bottom-60 right-0 z-[2] h-[415px] w-[390px] lg:bottom-0 lg:h-auto lg:w-[845px]"
      />

      <Image
        alt="general_3"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/general_3.png`}
        width={1000}
        height={699}
        className="absolute bottom-0 right-20 hidden xl:block"
      />

      <HomeBannerInfo />
      <HomeBannerNotice />
    </div>
  );
};

export default HomeBanner;
