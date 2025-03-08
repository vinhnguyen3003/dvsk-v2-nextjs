"use client";
import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";
import MobileTableHistoryOfBlessing from "./MobileTableHistoryOfBlessing";

const allData = [
  { id: 1, amount: 200, status: "Đã nhận", time: "28/02/2025" },
  { id: 2, amount: 500, status: "Đang chờ", time: "26/02/2025" },
  { id: 3, amount: 100, status: "Đã nhận", time: "20/02/2025" },
  { id: 4, amount: 300, status: "Thất bại", time: "15/02/2025" },
  { id: 5, amount: 200, status: "Đã nhận", time: "28/02/2025" },
  { id: 6, amount: 500, status: "Đang chờ", time: "26/02/2025" },
  { id: 7, amount: 100, status: "Đã nhận", time: "20/02/2025" },
  { id: 8, amount: 300, status: "Thất bại", time: "15/02/2025" },
  { id: 9, amount: 200, status: "Đã nhận", time: "28/02/2025" },
  { id: 10, amount: 500, status: "Đang chờ", time: "26/02/2025" },
  { id: 11, amount: 100, status: "Đã nhận", time: "20/02/2025" },
];

const HistoryOfBlessingMainContent = () => {
  return (
    <div className="relative z-10 px-4 py-[100px] xl:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ CHÚC PHÚC</TitleTag>
      </div>
      <div className="container">
        <DropdownHistoryOfBlessing />
        <div className="hidden sm:block">
          <TableHistoryOfBlessing data={allData} />
        </div>
        <div className="block sm:hidden">
          <MobileTableHistoryOfBlessing currentItems={allData} />
        </div>
      </div>
    </div>
  );
};

export default HistoryOfBlessingMainContent;
