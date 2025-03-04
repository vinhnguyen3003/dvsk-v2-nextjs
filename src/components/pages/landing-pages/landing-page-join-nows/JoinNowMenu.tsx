import React from "react";
import Link from "next/link";
import { NAV_MENU } from "@/constants/menu";

const JoinNowMenu = () => {
  return (
    <ul className="relative ml-auto flex flex-col items-end gap-8 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
      {NAV_MENU.map((menu) => (
        <li key={menu.name}>
          <Link
            href={menu.link}
            className="whitespace-nowrap py-2 text-base font-bold text-[#000500] transition-all hover:text-[#D39400] lg:text-xl"
          >
            {menu.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default JoinNowMenu;
