"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import HomeGameIntroductionVideo from "./HomeGameIntroductionVideo";
import HomeGameIntroductionContent from "./HomeGameIntroductionContent";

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
            className="md:h-full md:w-full"
          />

          <div className="absolute my-auto flex h-full items-center justify-center gap-5 md:flex-row md:gap-8 xl:gap-12">
            <div className="mx-auto flex h-4/5 w-4/5 flex-col items-center gap-6 md:w-[90%] md:flex-row md:gap-8">
              <HomeGameIntroductionVideo />
              <HomeGameIntroductionContent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeGameIntroduction;
