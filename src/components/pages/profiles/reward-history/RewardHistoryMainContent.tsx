"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownRewardHistory from "./DropdownRewardHistory";
import TableRewardHistory from "./TableRewardHistory";
import MobileTableRewardHistory from "./MobileTableRewardHistory";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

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
  {
    id: 8,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x3a2b55c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 9,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x3a12b55c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 10,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x32a2b55c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
  {
    id: 11,
    level: "F2",
    commission: "5%",
    TransactionCode: "0x23a2b55c7f8e...",
    amount: 200,
    type: "Thưởng hoa hồng",
    time: "27/11/20 20:50",
  },
];

const RewardHistoryMainContent = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="main-content-min-height relative z-10 px-4 py-[100px] xl:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ NHẬN THƯỞNG</TitleTag>
      </div>
      {isConnectedWallet ? (
        <div className="container">
          <DropdownRewardHistory />
          <div className="hidden sm:block">
            <TableRewardHistory data={allData} />
          </div>
          <div className="block sm:hidden">
            <MobileTableRewardHistory currentItems={allData} />
          </div>
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa lịch sử nhận thưởng" />
      )}
    </div>
  );
};
export default RewardHistoryMainContent;
