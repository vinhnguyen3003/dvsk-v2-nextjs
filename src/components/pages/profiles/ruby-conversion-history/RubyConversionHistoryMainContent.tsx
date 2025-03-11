"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";

const RubyConversionHistoryMainContent = () => {
  const allData = [
    {
      transactionCode: "TXN_001",
      network: 1,
      numberWVPC: 10,
      numberRuby: 5,
      status: "SUCCESS",
      time: "2023-11-15 10:30:00",
    },
    {
      transactionCode: "TXN_002",
      network: 2,
      numberWVPC: 8,
      numberRuby: 3,
      status: "FAILED",
      time: "2023-11-15 11:15:00",
    },
    {
      transactionCode: "TXN_003",
      network: 1,
      numberWVPC: 12,
      numberRuby: 7,
      status: "SUCCESS",
      time: "2023-11-15 12:00:00",
    },
    {
      transactionCode: "TXN_004",
      network: 3,
      numberWVPC: 5,
      numberRuby: 2,
      status: "PENDING",
      time: "2023-11-15 12:30:00",
    },
    {
      transactionCode: "TXN_005",
      network: 2,
      numberWVPC: 9,
      numberRuby: 4,
      status: "SUCCESS",
      time: "2023-11-15 13:15:00",
    },
    {
      transactionCode: "TXN_006",
      network: 1,
      numberWVPC: 15,
      numberRuby: 8,
      status: "SUCCESS",
      time: "2023-11-15 14:00:00",
    },
    {
      transactionCode: "TXN_007",
      network: 3,
      numberWVPC: 7,
      numberRuby: 3,
      status: "FAILED",
      time: "2023-11-15 14:30:00",
    },
    {
      transactionCode: "TXN_008",
      network: 2,
      numberWVPC: 11,
      numberRuby: 6,
      status: "SUCCESS",
      time: "2023-11-15 15:15:00",
    },
    {
      transactionCode: "TXN_009",
      network: 1,
      numberWVPC: 13,
      numberRuby: 7,
      status: "SUCCESS",
      time: "2023-11-15 16:00:00",
    },
    {
      transactionCode: "TXN_010",
      network: 3,
      numberWVPC: 6,
      numberRuby: 2,
      status: "PENDING",
      time: "2023-11-15 16:30:00",
    },
    {
      transactionCode: "TXN_011",
      network: 2,
      numberWVPC: 10,
      numberRuby: 5,
      status: "SUCCESS",
      time: "2023-11-15 17:15:00",
    },
  ];

  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ QUY ĐỔI RUBY</TitleTag>
      </div>
      <div className="container">
        <DropdownRubyConversionHistory />

        <div className="hidden sm:block">
          <TableRubyConversionHistory data={allData} />
        </div>
        <div className="block sm:hidden">
          <TableMobileRubyConversionHistory currentItems={allData} />
        </div>
      </div>
    </div>
  );
};

export default RubyConversionHistoryMainContent;
