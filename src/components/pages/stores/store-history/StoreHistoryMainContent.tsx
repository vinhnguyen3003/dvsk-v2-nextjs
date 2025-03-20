"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownStoreHistory from "./features/DropdownStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import TableStoreHistory from "./TableStoreHistory";

const StoreHistoryMainContent = () => {
  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToBtn path="/store" />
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
