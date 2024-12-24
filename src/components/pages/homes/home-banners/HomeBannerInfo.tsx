"use client";

import { Apple } from "lucide-react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const HomeBannerInfo = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <div className="absolute bottom-32 left-1/2 flex translate-x-[-50%] flex-col items-center justify-center">
      <p className="mb-8 inline-block w-full max-w-[240px] bg-gradient-to-r from-white to-[#EAC33A] bg-clip-text text-center text-base italic text-transparent md:mb-6 md:max-w-[531px] md:text-2xl">
        Nền tảng NFT khơi dậy niềm tự hào lịch sử hào hùng dân tộc
      </p>

      <div className="relative flex items-center justify-center md:w-full">
        <Image
          alt=""
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flag-connect-wallet.svg`}
          width={531}
          height={192}
          className="h-[80px] w-[224px] md:h-full md:w-full"
        />
        <div className="absolute grid h-full w-full grid-cols-2 p-2 md:grid-cols-4 md:gap-2 md:p-6">
          <div className="relative flex cursor-pointer items-center justify-center">
            <Image
              alt=""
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
            <div className="relative flex items-center justify-center">
              <Image
                alt=""
                src={`${GET_STATIC_IMAGE_URL}/assets/images/home/bg-banner-social.png`}
                width={114}
                height={68}
                className="h-full w-full"
              />

              <div className="absolute flex items-center gap-3">
                <Apple />
                <div className="text-[#7F5900]">
                  <p>Tải game</p>
                  <p className="font-bold">Appstore</p>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <Image
                alt=""
                src={`${GET_STATIC_IMAGE_URL}/assets/images/home/bg-banner-social.png`}
                width={114}
                height={68}
                className="h-full w-full"
              />

              <div className="absolute flex items-center gap-3">
                <Apple />
                <div className="text-[#7F5900]">
                  <p>Tải game</p>
                  <p className="font-bold">Appstore</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden h-full cursor-pointer flex-col justify-between gap-1 md:flex">
            <div className="relative flex items-center justify-center">
              <Image
                alt=""
                src={`${GET_STATIC_IMAGE_URL}/assets/images/home/bg-banner-social.png`}
                width={114}
                height={68}
                className="h-full w-full"
              />

              <div className="absolute flex items-center gap-3">
                <Apple />
                <div className="text-[#7F5900]">
                  <p>Tải game</p>
                  <p className="font-bold">Appstore</p>
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <Image
                alt=""
                src={`${GET_STATIC_IMAGE_URL}/assets/images/home/bg-banner-social.png`}
                width={114}
                height={68}
                className="h-full w-full"
              />

              <div className="absolute flex items-center gap-3">
                <Apple />
                <div className="text-[#7F5900]">
                  <p>Tải game</p>
                  <p className="font-bold">Appstore</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex cursor-pointer items-center justify-center">
            <Image
              alt=""
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "box-link-wallet.png" : "box-link-wallet-mobile.png"}`}
              width={80}
              height={56}
              className="h-[56px] w-20 md:h-full md:w-full"
            />
            <p className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] bg-gradient-to-b from-[#F0F8F3] to-[#C3E2CE] bg-clip-text text-center text-xs font-bold text-transparent md:text-xl">
              Liên kết ví
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerInfo;
