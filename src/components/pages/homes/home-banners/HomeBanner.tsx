import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeBannerInfo from "./HomeBannerInfo";
import HomeBannerNotice from "./HomeBannerNotice";

const HomeBanner = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/banner.png)`,
      }}
      className="relative h-[1000px] bg-cover bg-center"
    >
      <div className="absolute left-[47%] top-[25%] translate-x-[-50%] whitespace-nowrap font-calligraphy text-5xl text-whiteBase drop-shadow-[0_0_30px_#FFB300] md:text-7xl lg:text-9xl">
        <span>Đại Việt</span> <span>Sử Ký</span>
      </div>

      <HomeBannerInfo />
      <HomeBannerNotice />
    </div>
  );
};

export default HomeBanner;
