"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";

const RubyConversionHistoryMainContent = () => {
  const allData = [
    {
      transactionCode: "0x3a2b5c7f8c1...",
      network: 56, // Mạng BSC (Binance Smart Chain), thường là 56
      numberWVPC: 200,
      numberRuby: 200, // Thay vì "Số Lượng" như trong ảnh, tôi giả định là "Ruby"
      status: "Đã nhận",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x3a2b5c7f8c2...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Đang chờ",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x3a2b5c7f8e3...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Thất bại",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x342b5c7f8c4...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Thất bại",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x3a2b5c7f8c5...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Đã nhận",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x3a2b5c7f8c6...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Đang chờ",
      time: "27/11/20 20:50",
    },
    {
      transactionCode: "0x3a2b5c7f8e7...",
      network: 56,
      numberWVPC: 200,
      numberRuby: 200,
      status: "Đã nhận",
      time: "27/11/20 20:50",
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
