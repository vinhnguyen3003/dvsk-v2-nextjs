import React from "react";

const ReferralClaimDisplay = () => {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-base text-[#000500]">
        Hoa hồng được nhận thưởng
      </span>
      <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#BF0D0D] px-3 text-xl text-[#6B0E01]">
        <span>0x25...526dsc</span>
        <span>VPL</span>
      </div>
    </div>
  );
};

export default ReferralClaimDisplay;
