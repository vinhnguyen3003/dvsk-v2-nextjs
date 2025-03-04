"use client";
import TitleTag from "@/components/commons/TitleTag";

import BackToBtn from "../../commons/BackToBtn";
import DropdownRewardHistory from "./DropdownRewardHistory";
import RewardHistoryBackground from "./RewardHistoryBackground";
import TableRewardHistory from "./TableRewardHistory";

const allData = [
  {
    id: 1,
    level: "F1",
    commission: "8%", // Chuyển thành string
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 2,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Mua rương",
    time: "27/11/20 20:50",
  },
  {
    id: 3,
    level: "F3",
    commission: "3%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 4,
    level: "F4",
    commission: "1%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Mua rương",
    time: "27/11/20 20:50",
  },
  {
    id: 5,
    level: "F5",
    commission: "1%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 6,
    level: "F1",
    commission: "8%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Mua rương",
    time: "27/11/20 20:50",
  },
  {
    id: 7,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x3a2b5c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
];

const RewardHistory = () => {
  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <RewardHistoryBackground />
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ NHẬN THƯỞNG</TitleTag>
      </div>
      <div className="mx-auto mb-4 flex h-[48px] justify-end md:mx-12 md:w-[1600px]">
        <DropdownRewardHistory />
      </div>

      <TableRewardHistory data={allData} />
    </div>
  );
};
export default RewardHistory;
