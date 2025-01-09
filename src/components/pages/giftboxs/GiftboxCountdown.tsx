"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import dayjs from "dayjs";
import {
  GET_STATIC_IMAGE_URL,
  GIFTBOX_CLOCKED_COUNTDOWN_TIME,
} from "@/constants/commons";
import { calculateTimeLeft, genCountdownTime } from "@/utils/datetime";
import { useAppSelector } from "@/hooks/store";

const GiftboxCountdown = () => {
  const giftboxData = useAppSelector((state) => state.giftbox.giftboxData);
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    if (
      giftboxData?.isUserLocked ||
      !giftboxData?.userGiftbox?.locked?.lockedAt
    ) {
      setTimeLeft(0);
      return;
    }

    const totalTime =
      Number(giftboxData?.userGiftbox?.locked?.lockedAt) +
      GIFTBOX_CLOCKED_COUNTDOWN_TIME;

    const endDate = dayjs(totalTime).format();
    const initialTimeLeft = calculateTimeLeft(endDate as string);

    setTimeLeft(initialTimeLeft);

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        const newTime = prevTime - 1;
        if (newTime <= 0) {
          clearInterval(timer);
        }
        return newTime > 0 ? newTime : 0;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [giftboxData]);

  const countdownTime = useMemo(() => {
    if (!timeLeft) {
      return {
        minutes: "05",
        seconds: "00",
      };
    }
    return genCountdownTime(timeLeft);
  }, [timeLeft]);

  return (
    <div className="relative flex h-[140px] w-full items-center justify-center gap-8 overflow-hidden rounded-lg bg-[#6B0E01] p-4 md:h-[160px]">
      <div className="z-10 flex h-full flex-col justify-between bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-transparent">
        <span className="text-5xl font-semibold md:text-[56px]">
          {countdownTime.minutes}
        </span>
        <span className="text-2xl font-medium md:text-3xl">Phút</span>
      </div>
      <span className="z-10 bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-5xl font-semibold text-transparent md:text-[56px]">
        :
      </span>
      <div className="z-10 flex h-full flex-col justify-between bg-gradient-to-r from-[#FFFFFF] to-[#DED38B] bg-clip-text text-transparent">
        <span className="text-5xl font-semibold md:text-[56px]">
          {countdownTime.seconds}
        </span>
        <span className="text-2xl font-medium md:text-3xl">Giây</span>
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/countdown-flower-pattern.png`}
        alt="pattern"
        width={820}
        height={170}
        className="z-1 absolute inset-0 object-cover object-center"
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#7E000080] to-[#580101]" />
    </div>
  );
};

export default GiftboxCountdown;
