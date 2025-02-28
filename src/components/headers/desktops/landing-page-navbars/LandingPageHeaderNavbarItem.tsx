"use client";

import React from "react";
import Link from "next/link";

const LandingPageHeaderNavbarItem = ({
  data,
}: {
  data: {
    name: string;
    label: string;
    link: string;
  };
}) => {
  return (
    <li>
      <Link
        href={data.link}
        className="whitespace-nowrap py-2 text-base font-medium text-whiteBase transition-all hover:text-[#D39400] lg:text-xl"
      >
        {data.label}
      </Link>
    </li>
  );
};

export default LandingPageHeaderNavbarItem;
