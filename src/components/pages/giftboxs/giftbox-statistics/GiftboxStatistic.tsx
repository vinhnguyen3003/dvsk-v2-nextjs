import React from "react";

const GiftboxStatistic = () => {
  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <div className="flex flex-1 justify-between gap-4 rounded-lg bg-[#F4F4ED] px-6 py-4 text-2xl shadow md:flex-col md:justify-start">
        <span className="text-xl md:text-2xl">Tổng USDT</span>
        <span className="font-bold">$12,550.42</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 rounded-lg bg-[#F4F4ED] px-6 py-4 text-2xl shadow">
        <span className="text-xl md:text-2xl">Địa chỉ ví</span>
        <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#6B7F82] px-3">
          <span className="text-xl text-[#000500]">0x25...526dsc</span>
        </div>
      </div>
      <div className="flex flex-1 justify-between gap-4 rounded-lg bg-[#F4F4ED] px-6 py-4 text-2xl shadow md:flex-col md:justify-start">
        <span className="text-xl md:text-2xl">Đã mua</span>
        <span className="font-bold">0/5</span>
      </div>
    </div>
  );
};

export default GiftboxStatistic;
