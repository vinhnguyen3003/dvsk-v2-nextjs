"use client";

import TitleTag from "@/components/commons/TitleTag";
import DropdownStoreHistory from "./features/DropdownStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import TableStoreHistory from "./TableStoreHistory";
import BackToButton from "@/components/commons/BackToButton";

const StoreHistoryMainContent = () => {
  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton redirecLink="/store" />
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>

      <div className="container flex flex-col gap-4">
        <DropdownStoreHistory />
        <div className="hidden md:block">
          <TableStoreHistory />
        </div>
        <div className="block md:hidden">
          <MobileTableStoreHistory />
        </div>
      </div>
    </div>
  );
};

export default StoreHistoryMainContent;
