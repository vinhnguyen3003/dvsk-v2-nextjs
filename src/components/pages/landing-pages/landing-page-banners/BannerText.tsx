import React from "react";

const BannerText = () => {
  return (
    <div className="z-[2] mt-16 flex flex-col items-center gap-8 font-calligraphy text-[80px] text-whiteBase md:mt-[12%] md:text-[180px] min-[1920px]:text-[220px]">
      <div>
        <span className="inline-block animate-zoom-in">Đại</span>
        <span className="ml-4 inline-block animate-zoom-in lg:ml-8">Việt</span>
      </div>
      <div>
        <span className="inline-block animate-zoom-in">Sử </span>
        <span className="ml-8 inline-block animate-zoom-in lg:ml-16">Ký</span>
      </div>
    </div>
  );
};

export default BannerText;
