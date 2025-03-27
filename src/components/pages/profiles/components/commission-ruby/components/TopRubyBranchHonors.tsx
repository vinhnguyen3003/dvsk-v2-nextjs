import React, { useMemo } from "react";
import Image from "next/image";
import {
  EMPTY_DISPLAY_PATTERN,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import CopyButton from "@/components/commons/CopyButton";

const TopRubyBranchHonors = () => {
  const { f1LeaderBoard } = useAppSelector(
    (state) => state.profile.commissionData,
  );

  const convertedF1LeaderBoard = useMemo(() => {
    return f1LeaderBoard
      .filter((item) => item.totalSpent)
      .sort((a, b) => (a.totalSpent < b.totalSpent ? 1 : -1))
      .slice(0, 5);
  }, [f1LeaderBoard]);

  return f1LeaderBoard.length ? (
    <div className="mt-4 flex w-full flex-col items-center justify-center gap-6 lg:gap-8">
      <h3 className="text-center text-lg font-bold text-[#A63B2C] lg:text-[32px]">
        Tôn Vinh 5 Chiến Tướng Hào Phóng Nhất Trong Nhóm Của Bạn
      </h3>
      <ul className="flex w-full flex-col gap-6 lg:flex-row lg:justify-center">
        {convertedF1LeaderBoard.map((item, index) => (
          <RubyBranchHonorItem
            key={index}
            playerName={item.userId}
            totalRuby={item.totalSpent}
          />
        ))}
      </ul>
    </div>
  ) : null;
};

export default TopRubyBranchHonors;

const RubyBranchHonorItem = ({
  playerName,
  totalRuby,
}: {
  playerName: string;
  totalRuby: number;
}) => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);

  const formattedPlayerName = playerName
    ? formatTrxId(playerName)
    : EMPTY_DISPLAY_PATTERN;

  const formattedTotalRuby = totalRuby
    ? formatCommaAndDotForBalance(totalRuby)
    : EMPTY_DISPLAY_PATTERN;

  const bgStyleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "bg-[#2B3334] ";
      case 2:
        return "bg-[#427655] ";
      case 3:
        return "bg-[#082C66]";
      case 4:
        return "bg-[#4B1A5F]";
      case 5:
        return "bg-[#400801]";
      default:
        return "bg-[#2B3334]";
    }
  }, [currentLevel]);

  return (
    <li
      className={cn(
        "relative flex w-full items-center justify-center rounded-lg px-4 py-6 lg:max-w-[300px]",
        bgStyleByLevel,
      )}
    >
      <div className="absolute h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/honor-bg-box.svg`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>

      <div className="z-10 flex flex-col items-center justify-center text-center text-base font-extrabold text-[#F4F4ED]">
        <div className="flex gap-2">
          {formattedPlayerName}
          <CopyButton value={playerName} className="text-[#F4F4ED]" />
        </div>
        <div className="flex items-center justify-center gap-2">
          <p className="profile-text-colo font-garamond text-xl font-medium">
            {formattedTotalRuby}
          </p>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={16}
            height={16}
          />
        </div>
      </div>
    </li>
  );
};
