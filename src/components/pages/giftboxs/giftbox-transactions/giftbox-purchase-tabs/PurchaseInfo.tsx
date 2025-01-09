"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";

const PurchaseInfo = () => {
  const selectedGiftbox = useAppSelector(
    (state) => state.giftbox.selectedGiftbox,
  );
  const giftboxList = useAppSelector((state) => state.giftbox.giftboxList);
  const lockedGiftbox = useAppSelector((state) => state.giftbox.lockedGiftbox);

  const giftboxDisplay = useMemo(() => {
    const boxId = lockedGiftbox ? lockedGiftbox.id : selectedGiftbox;
    const findIndex = giftboxList.findIndex((giftbox) => giftbox === boxId);
    return findIndex + 1;
  }, [lockedGiftbox, selectedGiftbox, giftboxList]);

  return (
    <>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/icons/unsold-gift.svg`}
        alt="gift"
        width={100}
        height={100}
        className="mx-auto mt-2 h-14 w-14 md:h-24 md:w-24"
      />
      {giftboxDisplay ? (
        <span className="text-lg text-[#000500] md:text-2xl">
          Hộp quà số: {giftboxDisplay}
        </span>
      ) : (
        <span className="text-lg text-[#000500] md:text-2xl">
          Vui lòng chọn hộp quà
        </span>
      )}
    </>
  );
};

export default PurchaseInfo;
