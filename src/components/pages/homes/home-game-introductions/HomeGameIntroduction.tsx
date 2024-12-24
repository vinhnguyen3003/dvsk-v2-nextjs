"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const HomeGameIntroduction = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <div className="relative flex h-full flex-col items-center justify-center py-20 md:py-40">
      <Image
        alt="banner-introduct"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-introduct-cloud.png`}
        width={1608}
        height={654}
        className="absolute inset-0 h-full w-full"
      />
      <Image
        alt="banner-introduct"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-introduct-cloud-blur.png`}
        width={1608}
        height={654}
        className="absolute inset-0 h-full w-full"
      />

      <div className="relative w-full md:px-6">
        <div className="mb-8 w-full text-center md:mb-16">
          <TitleTag>
            <p>Giới thiệu trò chơi</p>
          </TitleTag>
        </div>

        <div className="relative flex items-center justify-center">
          <Image
            alt="introduction-scroll"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "introduction-scroll-desktop.svg" : "introduction-scroll-mobile.svg"}`}
            width={1608}
            height={654}
            className="h-full w-full"
          />

          <div className="absolute flex flex-col items-center justify-center gap-5 md:flex-row md:gap-8 xl:gap-12">
            <div className="flex max-w-[300px] flex-col items-center gap-5 sm:max-w-[600px] md:max-w-[700px] md:flex-row md:gap-8 lg:max-w-[920px] xl:max-w-[1100px] 2xl:max-w-[1400px]">
              <div className="h-full flex-1">
                <video
                  autoPlay
                  controls
                  muted
                  className="h-full w-full rounded-lg border-[2px] border-solid border-[#FFF1BE] object-cover"
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/home/video-introduction.mp4`}
                ></video>
              </div>

              <div className="flex-1">
                <div className="mb-4 lg:mb-6 xl:mb-10">
                  <span className="mr-1 text-base font-semibold text-[#EDCC7F] md:text-xl lg:text-3xl xl:text-4xl 2xl:text-5xl">
                    Đại Việt Sử Ký
                  </span>
                  <span className="text-xs font-semibold text-whiteBase lg:text-sm xl:text-xl 2xl:text-2xl">
                    toàn thư là bộ chính sử Việt Nam xưa nhất còn tồn tại nguyên
                    vẹn đến ngày nay, là di sản vô giá của văn hóa dân tộc. Đội
                    ngũ sản xuất đã thiết kế những dấu ấn đậm bản sắc dân tộc
                    như: nhà sàn, nón lá, lũy tre, chim hồng hạc, trang phục áo
                    dài và trang phục tướng quân Việt Nam xưa.
                  </span>
                </div>

                <p className="text-xs font-semibold text-whiteBase lg:text-sm xl:text-xl 2xl:text-2xl">
                  Với sứ mệnh mang lịch sử đến gần với giới trẻ Việt Nam, đội
                  ngũ Vietsmile đã phát hành game lịch sử mang tên Đại Việt sử
                  ký vào tháng 2 năm 2024. Trong game, người chơi hóa thân thành
                  các tướng anh hùng Đại Việt, sử dụng trí thông minh, tài mưu
                  lược và kỹ năng để xây dựng giang sơn, mở rộng bờ cõi, điều
                  hành đất nước, và chống giặc ngoại xâm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeGameIntroduction;
