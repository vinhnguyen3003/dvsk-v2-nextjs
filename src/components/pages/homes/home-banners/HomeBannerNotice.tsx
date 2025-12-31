import React from "react";

const HomeBannerNotice = () => {
  return (
    <div className="absolute bottom-40 right-1/2 z-10 flex translate-x-[50%] items-center gap-1 rounded-lg bg-[#15191A] md:bottom-20 md:right-4 md:max-w-[400px] md:translate-x-[0%] lg:bottom-8">
      <div>
        <p className="flex h-[54px] w-[54px] items-center justify-center rounded-lg bg-white text-base font-bold md:h-[84px] md:w-[84px] md:text-[32px]">
          18+
        </p>
      </div>

      <div className="block h-[54px] w-[1px] bg-whiteBase md:h-20"></div>

      <p className="w-full px-2 text-[8px] font-bold text-whiteBase md:text-base">
        Chơi game quá 180 phút một ngày sẽ ảnh hưởng đến sức khỏe
      </p>
    </div>
  );
};

export default HomeBannerNotice;
