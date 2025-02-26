import Image from "next/image";
import React from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import UserReferralPanel from "./UserReferralPanel";
import Link from "next/link";

const ReferralOverview = () => {
  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-6 rounded-2xl bg-gradient-to-b from-[#D9DFE050] to-[#E7EBEB] px-4 py-6 lg:flex-row">
      <div className="absolute h-full w-full overflow-hidden opacity-30">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>
      <h4 className="text-center text-xl font-extrabold">
        Bạn sẽ nhận được <span className="text-[#BF0D0D]">1% hoa hồng</span>{" "}
        ruby từ những người tham gia game với link giới thiệu của bạn
      </h4>
      <UserReferralPanel />
      <div className="flex w-full flex-col justify-center gap-6 rounded-2xl bg-white p-6 text-xl font-bold">
        <h3 className="text-[#A63B2C]">Lịch sử mời</h3>
        <Link href="/" className="underline">
          Xem chi tiết
        </Link>
      </div>
      <div className="flex w-full flex-col justify-center gap-6 rounded-2xl bg-white p-6 text-xl font-bold">
        <h3 className="text-[#A63B2C]">Quản lí nhánh</h3>
        <Link href="/" className="underline">
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default ReferralOverview;
