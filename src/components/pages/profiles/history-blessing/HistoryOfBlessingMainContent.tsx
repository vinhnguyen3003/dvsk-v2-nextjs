"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";
import MobileTableHistoryOfBlessing from "./MobileTableHistoryOfBlessing";

const HistoryOfBlessingMainContent = () => {
  return (
    <div className="relative z-10 min-h-[160vh] px-4 py-[80px] xl:px-6">
      <BackToBtn path="/profile" />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ CHÚC PHÚC</TitleTag>
      </div>
      <div className="container">
        <DropdownHistoryOfBlessing className="w-full md:w-fit" />
        <div className="hidden sm:block">
          <TableHistoryOfBlessing />
        </div>
        <div className="block sm:hidden">
          <MobileTableHistoryOfBlessing />
        </div>
      </div>
    </div>
  );
};

export default HistoryOfBlessingMainContent;
