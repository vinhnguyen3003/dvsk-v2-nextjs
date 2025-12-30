"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/navigation";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import HomeBannerDownloadGame from "./HomeBannerDownloadGame";
import { HomeBannerEmail } from "./HomeBannerEmail";

const HomeBannerInfo = () => {
  const { push } = useRouter();
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  const handleRedirectPage = (url: string) => {
    push(url);
  };

  const handleOpenGooglePlay = () => {
    window.open(
      "https://play.google.com/store/apps/details?id=com.vpc.dvsk",
      "_blank",
    );
  };

  return (
    <div className="absolute bottom-60 left-1/2 z-10 flex w-full -translate-x-1/2 flex-col items-center justify-center px-4 lg:bottom-32 lg:w-auto lg:px-0">
      <HomeBannerEmail />

      <div className="relative flex items-center justify-center lg:w-full">
        <Image
          alt="flag"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "flag-connect-wallet.svg" : "flag-connect-wallet-mobile.png"}`}
          width={531}
          height={192}
          className="h-[80px] w-[224px] md:h-full md:w-full"
        />
        <div className="absolute grid h-full w-full grid-cols-2 p-2 md:grid-cols-4 md:gap-2 md:p-6">
          <div
            onClick={() => handleRedirectPage("/giftbox")}
            className="relative flex cursor-pointer items-center justify-center drop-shadow-[0_0_5px_#FFFFFF66]"
          >
            <Image
              alt="box-sign-up"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "box-sign-up.png" : "box-sign-up-mobile.png"}`}
              width={80}
              height={56}
              className="h-[56px] w-20 md:h-full md:w-full"
            />
            <p className="absolute bg-gradient-to-b from-[#FFF2D3] to-[#D39400] bg-clip-text text-center text-xs font-bold text-transparent md:text-2xl">
              Đổi hộp quà
            </p>
          </div>

          <div className="hidden h-full cursor-pointer flex-col justify-between gap-1 md:flex">
            <HomeBannerDownloadGame app="Appstore" imageUrl="apple" />
            <HomeBannerDownloadGame
              app="CHPlay"
              imageUrl="chplay"
              onClick={handleOpenGooglePlay}
            />
          </div>

          <div className="hidden h-full cursor-pointer flex-col justify-between gap-1 md:flex">
            <HomeBannerDownloadGame app="Window" imageUrl="chplay" />
            <HomeBannerDownloadGame app="APK" imageUrl="apk" />
          </div>

          <div
            onClick={() => handleRedirectPage("/plotline")}
            className="relative flex cursor-pointer items-center justify-center drop-shadow-[0_0_5px_#FFFFFF66]"
          >
            <Image
              alt="box-link-wallet"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "box-link-wallet.png" : "box-link-wallet-mobile.png"}`}
              width={80}
              height={56}
              className="h-[56px] w-20 md:h-full md:w-full"
            />
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-[#F0F8F3] to-[#C3E2CE] bg-clip-text text-center text-xs font-bold text-transparent md:text-2xl">
              Cốt truyện
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerInfo;
