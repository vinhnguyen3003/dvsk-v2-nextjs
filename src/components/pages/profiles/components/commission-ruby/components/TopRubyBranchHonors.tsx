import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import React from "react";

// Dumb data
const data = [
  {
    playerName: "Người chơi 1",
    totalRuby: 100,
  },
  {
    playerName: "Người chơi 2",
    totalRuby: 200,
  },
  {
    playerName: "Người chơi 3",
    totalRuby: 300,
  },
  {
    playerName: "Người chơi 4",
    totalRuby: 400,
  },
  {
    playerName: "Người chơi 5",
    totalRuby: 500,
  },
];

const TopRubyBranchHonors = () => {
  return (
    <div className="mt-4 flex flex-col items-center justify-center gap-6">
      <h3 className="text-center text-lg font-bold text-[#A63B2C]">
        Tôn Vinh 5 Chiến Tướng Hào Phóng Nhất Trong Nhóm Của Bạn
      </h3>
      <ul className="flex w-full flex-col gap-6">
        {data.map((item, index) => (
          <RubyBranchHonorItem
            key={index}
            playerName={item.playerName}
            totalRuby={item.totalRuby}
          />
        ))}
      </ul>
    </div>
  );
};

export default TopRubyBranchHonors;

const RubyBranchHonorItem = ({
  playerName,
  totalRuby,
}: {
  playerName: string;
  totalRuby: number;
}) => {
  return (
    <li className="relative flex w-full items-center justify-center rounded-lg bg-[#2B3334] px-4 py-6">
      <div className="absolute h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/honor-bg-box.svg`}
          alt="background"
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-center justify-center text-center text-base font-extrabold text-[#F4F4ED]">
        {playerName}
        <div className="flex items-center justify-center gap-2">
          <p className="profile-text-colo font-garamond text-xl font-medium">
            {totalRuby}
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
