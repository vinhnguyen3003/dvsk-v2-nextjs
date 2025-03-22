"use client";

import Link from "next/link";
import { MousePointer2 } from "lucide-react";
import TitleTag from "@/components/commons/TitleTag";
import DropdownStoreHistory from "./features/DropdownStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import TableStoreHistory from "./TableStoreHistory";

const StoreHistoryMainContent = () => {
  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <Link
          href="/store"
          className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 cursor-pointer items-center gap-1 hover:opacity-80 md:inline-flex"
        >
          <MousePointer2 className="h-9 w-9 rotate-[-45deg] fill-[#D39400] text-[#D39400]" />

          <span className="text-2xl font-semibold text-[#D39400]">Trở về</span>
        </Link>
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>

      <div className="container">
        <div className="mb-4">
          <DropdownStoreHistory />
        </div>
        <div className="hidden sm:block">
          <TableStoreHistory />
        </div>
        <div className="block sm:hidden">
          <MobileTableStoreHistory />
        </div>
      </div>
    </div>
  );
};

export default StoreHistoryMainContent;
