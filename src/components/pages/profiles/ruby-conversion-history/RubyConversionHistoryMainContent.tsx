"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";

const RubyConversionHistoryMainContent = () => {
  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <BackToBtn path="/profile" />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ QUY ĐỔI RUBY</TitleTag>
      </div>
      <div className="container">
        <DropdownRubyConversionHistory />

        <div className="hidden md:block">
          <TableRubyConversionHistory />
        </div>
        <div className="block md:hidden">
          <TableMobileRubyConversionHistory />
        </div>
      </div>
    </div>
  );
};

export default RubyConversionHistoryMainContent;
