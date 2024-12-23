import { Apple } from "lucide-react";
import Image from "next/image";
import React from "react";

import PatternButton from "@/components/commons/PatternButton";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeBannerInfo = () => {
  return (
    <div className="absolute w-[240px] md:w-[525px] left-1/2 translate-x-[-50%] bottom-32">
      <p className="text-base md:text-2xl text-center mb-14 md:mb-3 w-full bg-gradient-to-r italic from-white  to-[#EAC33A] inline-block text-transparent bg-clip-text">
        Nền tảng NFT khơi dậy niềm tự hào lịch sử hào hùng dân tộc
      </p>

      <div className="relative">
        <Image
          alt=""
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flag-connect-wallet.svg`}
          width={190}
          height={80}
          className="md:w-[530px] md:h-[192px] w-[224px] h-[80px]"
        />
        <div className="grid absolute w-full top-0 left-0 grid-cols-2 md:grid-cols-4 py-3 md:py-6 p-6 gap-2 max-h-[144px]">
          <div
            style={{
              backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/box-sign-up.png)`,
            }}
            className="bg-cover h-[56px] md:h-[144px] cursor-pointer relative bg-no-repeat"
          >
            <p className="text-base md:text-2xl absolute left-1/2 translate-x-[-50%] text-center top-1/2 translate-y-[-50%] bg-gradient-to-b from-[#FFF2D3]  to-[#D39400] bg-clip-text font-bold text-transparent">
              Đổi hộp quà
            </p>
          </div>

          <div className="hidden md:flex flex-col gap-1 justify-between">
            <PatternButton
              children={
                <div className="flex gap-3 items-center">
                  <Apple />
                  <div className="flex flex-col justify-center items-center">
                    <p>Tải game</p>
                    <p>Appstore</p>
                  </div>
                </div>
              }
              className="w-[114px] h-[68px]"
            />
            <PatternButton
              children={
                <div className="flex gap-3 items-center">
                  <Apple />
                  <div className="flex flex-col justify-center items-center">
                    <p>Tải game</p>
                    <p>Google Play</p>
                  </div>
                </div>
              }
              className="w-[114px] h-[68px]"
            />
          </div>

          <div className="hidden md:flex flex-col gap-1 justify-between">
            <PatternButton
              children={
                <div className="flex gap-3 items-center">
                  <Apple />
                  <div className="flex flex-col justify-center items-center">
                    <p>Tải game</p>
                    <p>Window</p>
                  </div>
                </div>
              }
              className="w-[114px] h-[68px]"
            />

            <PatternButton
              children={
                <div className="flex gap-3 items-center">
                  <Apple />
                  <div className="flex flex-col justify-center items-center">
                    <p>Tải game</p>
                    <p>Appstore</p>
                  </div>
                </div>
              }
              className="w-[114px] h-[68px]"
            />
          </div>

          <div
            style={{
              backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/home/box-link-wallet.png)`,
            }}
            className="bg-cover cursor-pointer relative bg-no-repeat"
          >
            <p className="text-sm md:text-xl absolute left-1/2 translate-x-[-50%] text-center top-1/2 translate-y-[-50%] bg-gradient-to-b from-[#F0F8F3]  to-[#C3E2CE] bg-clip-text font-bold text-transparent">
              Liên kết ví
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerInfo;
