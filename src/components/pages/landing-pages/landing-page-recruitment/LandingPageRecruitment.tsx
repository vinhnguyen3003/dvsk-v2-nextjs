"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import DesktopRecruitment from "./desktops/DesktopRecruitment";
import MobileRecruitment from "./mobiles/MobileRecruitment";
import { MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const LandingPageRecruitment = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });
  const [mounted] = useCheckHydrationMismatch();

  if (!mounted) return;

  return (
    <>{isDesktopLaptop ? <DesktopRecruitment /> : <MobileRecruitment />}</>
  );
};

export default LandingPageRecruitment;
