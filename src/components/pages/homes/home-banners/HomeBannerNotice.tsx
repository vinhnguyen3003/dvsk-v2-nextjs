import React from "react";

const HomeBannerNotice = () => {
  return (
    <div className="absolute bottom-4 right-4 flex max-h-[94px] max-w-[135px] items-center gap-2 rounded-lg bg-[#15191A] p-[5px] md:max-w-[400px]">
      <div>
        <p className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-base md:h-[84px] md:w-[84px] md:text-[32px]">
          18+
        </p>
      </div>

      <div className="hidden h-20 w-[1px] bg-whiteBase md:block"></div>

      <p className="w-full text-xs text-whiteBase md:text-base">
        Chơi game quá 180 phút một ngày sẽ ảnh hưởng đến sức khỏe
      </p>
    </div>
  );
};

export default HomeBannerNotice;
