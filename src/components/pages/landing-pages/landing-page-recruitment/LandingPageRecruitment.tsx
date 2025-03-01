"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import DesktopRecruitment from "./desktops/DesktopRecruitment";
import MobileRecruitment from "./mobiles/MobileRecruitment";
import { MEDIA_QUERY } from "@/constants/commons";

const LandingPageRecruitment = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  return (
    <>{isDesktopLaptop ? <DesktopRecruitment /> : <MobileRecruitment />}</>
  );
};

export default LandingPageRecruitment;
