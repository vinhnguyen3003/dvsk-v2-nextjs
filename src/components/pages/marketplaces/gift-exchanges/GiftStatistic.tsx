import React from "react";

const GiftStatistic = () => {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 text-[#000500]">
        <span className="text-sm md:text-xl">Số hộp quà hiện đang sở hữu</span>
        <span className="text-xl md:text-4xl">0/5</span>
      </div>
      <span className="text-sm text-[#BF0D0D] md:text-xl">
        Lưu ý : Mỗi ví chỉ được sở hữu tối đa 5 hộp quà
      </span>
    </div>
  );
};

export default GiftStatistic;
