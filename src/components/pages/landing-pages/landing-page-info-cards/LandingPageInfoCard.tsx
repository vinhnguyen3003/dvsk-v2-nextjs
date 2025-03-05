"use client";

import React from "react";
import CardStack from "./CardStack";
import SelectedCardDescription from "./SelectedCardDescription";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const LandingPageInfoCard = () => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.4,
  });

  return (
    <div className="overflow-hidden bg-[#7AA2CD]">
      <div
        ref={ref}
        className="container flex max-h-[1200px] w-full flex-col items-center justify-center gap-20 py-28 lg:h-screen lg:flex-row lg:gap-40"
      >
        <CardStack isIntersecting={isIntersecting} />
        <SelectedCardDescription isIntersecting={isIntersecting} />
      </div>
    </div>
  );
};

export default LandingPageInfoCard;
