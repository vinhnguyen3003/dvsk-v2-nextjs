"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import { MEDIA_QUERY } from "@/constants/commons";

const MobileRoadmap = () => {
  const isDesktopLaptop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });
  if (isDesktopLaptop) return null;

  return <div></div>;
};

export default MobileRoadmap;
