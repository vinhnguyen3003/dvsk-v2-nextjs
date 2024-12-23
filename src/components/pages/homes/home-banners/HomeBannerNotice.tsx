import React from "react";

const HomeBannerNotice = () => {
  return (
    <div className="bg-[#15191A] max-w-[135px] md:max-w-[400px] rounded-lg absolute max-h-[94px] bottom-4 right-4 gap-2 p-[5px] flex items-center">
      <div>
        <p className="bg-white rounded-lg md:w-[84px] w-7 h-7 md:h-[84px] text-base md:text-[32px] flex items-center justify-center">
          18+
        </p>
      </div>

      <div className="w-[1px] bg-whiteBase h-20 md:block hidden"></div>

      <p className="text-whiteBase w-full md:text-base text-xs">
        Chơi game quá 180 phút một ngày sẽ ảnh hưởng đến sức khỏe
      </p>
    </div>
  );
};

export default HomeBannerNotice;
