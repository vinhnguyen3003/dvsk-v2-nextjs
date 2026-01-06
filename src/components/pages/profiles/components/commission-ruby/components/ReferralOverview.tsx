import Image from "next/image";
import React, { useMemo } from "react";
import Link from "next/link";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import UserReferralPanel from "./UserReferralPanel";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";

const ReferralOverview = () => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);

  const bgStyleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "from-[#D9DFE000] to-[#E7EBEB]";
      case 2:
        return "from-[#F4F4ED00] to-[#A4D3B5]";
      case 3:
        return "from-[#F4F4ED33] to-[#5381CA]";
      case 4:
        return "from-[#F4F4ED33] to-[#741997]";
      case 5:
        return "from-[#F4F4ED33] to-[#DB6C73]";
      default:
        return "from-[#D9DFE000] to-[#E7EBEB]";
    }
  }, [currentLevel]);

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-6 rounded-2xl bg-gradient-radial-to-middle px-4 py-6",
        bgStyleByLevel,
      )}
    >
      <div className="absolute h-full w-full overflow-hidden opacity-30">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>
      <h4 className="text-center text-xl font-extrabold lg:w-[40%] lg:text-2xl">
        Bạn sẽ nhận được <span className="text-[#BF0D0D]">1% hoa hồng</span>{" "}
        ruby từ những người tham gia game với link giới thiệu của bạn
      </h4>
      <div className="z-10 flex w-full flex-col items-center justify-center gap-6 lg:flex-row">
        <UserReferralPanel />
        <div className="flex w-full flex-1 flex-col justify-center gap-6 rounded-2xl bg-white p-6 text-xl font-bold">
          <h3 className="text-[#A63B2C]">Lịch sử mời</h3>
          <Link href="/profile/invitation-history" className="underline">
            Xem chi tiết
          </Link>
        </div>
        <div className="flex w-full flex-1 flex-col justify-center gap-6 rounded-2xl bg-white p-6 text-xl font-bold">
          <h3 className="text-[#A63B2C]">Quản lí nhánh</h3>
          <Link href="#" className="pointer-events-none underline opacity-50">
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReferralOverview;
