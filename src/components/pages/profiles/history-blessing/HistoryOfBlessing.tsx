"use client";
import TitleTag from "@/components/commons/TitleTag";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import HistoryOfBlessingBackground from "./HistoryOfBlessingBackground";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing"; // Import TableHistoryOfBlessing
import BackToBtn from "./features/BackToBtn";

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

const HistoryOfBlessing = () => {
  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <HistoryOfBlessingBackground />
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>LỊCH SỬ CHÚC PHÚC</TitleTag>
      </div>
      <div className="mb-4 flex justify-end">
        <DropdownHistoryOfBlessing />
      </div>
      {/* Gọi TableHistoryOfBlessing và truyền dữ liệu */}
      <TableHistoryOfBlessing data={allData} />
    </div>
  );
};

export default HistoryOfBlessing;
