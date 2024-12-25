import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeBannerInfo from "./HomeBannerInfo";
import HomeBannerNotice from "./HomeBannerNotice";

const HomeBanner = () => {
  return (
    <div className="relative h-[1080px] w-full">
      <div className="absolute bottom-0 left-0 z-[3] h-full w-full bg-gradient-to-b from-transparent to-[#000000]" />
      <Image
        alt="banner"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner.png`}
        width={1920}
        height={1080}
        className="absolute h-full w-full object-cover"
      />
      <div className="absolute left-[47%] top-[25%] z-10 translate-x-[-50%] whitespace-nowrap font-calligraphy text-5xl text-whiteBase drop-shadow-[0_0_30px_#FFB300] md:text-7xl lg:text-9xl">
        <span>Đại Việt</span> <span>Sử Ký</span>
      </div>

      <HomeBannerInfo />
      <HomeBannerNotice />
    </div>
  );
};

export default HomeBanner;
