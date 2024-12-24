import { Apple } from "lucide-react";
import Image from "next/image";
import React from "react";

import PatternButton from "@/components/commons/PatternButton";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeBannerInfo = () => {
  return (
    <div className="absolute bottom-32 left-1/2 w-[240px] translate-x-[-50%] md:w-[525px]">
      <p className="mb-14 inline-block w-full bg-gradient-to-r from-white to-[#EAC33A] bg-clip-text text-center text-base italic text-transparent md:mb-3 md:text-2xl">
        Nền tảng NFT khơi dậy niềm tự hào lịch sử hào hùng dân tộc
      </p>

      <div className="relative">
        <Image
          alt=""
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flag-connect-wallet.svg`}
          width={190}
          height={80}
          className="h-[80px] w-[224px] md:h-[192px] md:w-[530px]"
        />
        <div className="absolute left-0 top-0 grid max-h-[144px] w-full grid-cols-2 gap-2 p-6 py-3 md:grid-cols-4 md:py-6">
          <div
            style={{
              backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/box-sign-up.png)`,
            }}
            className="relative h-[56px] cursor-pointer bg-cover bg-no-repeat md:h-[144px]"
          >
            <p className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] bg-gradient-to-b from-[#FFF2D3] to-[#D39400] bg-clip-text text-center text-base font-bold text-transparent md:text-2xl">
              Đổi hộp quà
            </p>
          </div>

          <div className="hidden flex-col justify-between gap-1 md:flex">
            <PatternButton className="h-[68px] w-[114px]">
              <div className="flex items-center gap-3">
                <Apple />
                <div className="flex flex-col items-center justify-center">
                  <p>Tải game</p>
                  <p>Appstore</p>
                </div>
              </div>
            </PatternButton>
            <PatternButton className="h-[68px] w-[114px]">
              <div className="flex items-center gap-3">
                <Apple />
                <div className="flex flex-col items-center justify-center">
                  <p>Tải game</p>
                  <p>Google Play</p>
                </div>
              </div>
            </PatternButton>
          </div>

          <div className="hidden flex-col justify-between gap-1 md:flex">
            <PatternButton className="h-[68px] w-[114px]">
              <div className="flex items-center gap-3">
                <Apple />
                <div className="flex flex-col items-center justify-center">
                  <p>Tải game</p>
                  <p>Window</p>
                </div>
              </div>
            </PatternButton>

            <PatternButton className="h-[68px] w-[114px]">
              <div className="flex items-center gap-3">
                <Apple />
                <div className="flex flex-col items-center justify-center">
                  <p>Tải game</p>
                  <p>Appstore</p>
                </div>
              </div>
            </PatternButton>
          </div>

          <div
            style={{
              backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/box-link-wallet.png)`,
            }}
            className="relative cursor-pointer bg-cover bg-no-repeat"
          >
            <p className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] bg-gradient-to-b from-[#F0F8F3] to-[#C3E2CE] bg-clip-text text-center text-sm font-bold text-transparent md:text-xl">
              Liên kết ví
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerInfo;
