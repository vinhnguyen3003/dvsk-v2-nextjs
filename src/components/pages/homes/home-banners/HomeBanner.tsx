import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeBannerInfo from "./HomeBannerInfo";
import HomeBannerNotice from "./HomeBannerNotice";

const HomeBanner = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/banner.png)`,
      }}
      className="bg-cover h-[1000px] bg-center relative"
    >
      <div className="font-calligraphy whitespace-nowrap top-[25%] text-whiteBase drop-shadow-[0_0_30px_#FFB300] absolute left-[47%] translate-x-[-50%] text-5xl md:text-7xl lg:text-9xl ">
        <span>Đại Việt</span> <span>Sử Ký</span>
      </div>

      <HomeBannerInfo />
      <HomeBannerNotice />
    </div>
  );
};

export default HomeBanner;
