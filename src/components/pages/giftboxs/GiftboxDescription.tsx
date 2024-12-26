import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const GiftboxDescription = () => {
  const giftboxList = [
    {
      id: 1,
      image: "selected-gift.svg",
      name: "Hộp quà đang được chọn",
    },
    {
      id: 2,
      image: "unsold-gift.svg",
      name: "Hộp quà chưa mua",
    },
    {
      id: 3,
      image: "blocking-gift.svg",
      name: "Hộp quà đang khóa",
    },
    {
      id: 4,
      image: "sold-gift.svg",
      name: "Hộp quà đã bán",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-8 rounded-lg bg-[#F4F4ED] px-4 py-6 shadow">
      {giftboxList.map((gift) => (
        <div className="flex items-center gap-4" key={gift.id}>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/${gift.image}`}
            alt="gift"
            width={30}
            height={30}
            className="h-8 w-8 md:h-8 md:w-8"
          />
          <span className="text-sm font-bold md:text-xl">{gift.name}</span>
        </div>
      ))}
    </div>
  );
};

export default GiftboxDescription;
