"use client";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";

const allData = [
  { id: 1, amount: 200, status: "Đã nhận", time: "28/02/2025" },
  { id: 2, amount: 500, status: "Đang chờ", time: "26/02/2025" },
  { id: 3, amount: 100, status: "Đã nhận", time: "20/02/2025" },
  { id: 4, amount: 300, status: "Thất bại", time: "15/02/2025" },
];

const HistoryOfBlessing = () => {
  return (
    <div className="p-4">
      <div className="mb-4 flex justify-end">
        <DropdownHistoryOfBlessing />
      </div>
      <TableHistoryOfBlessing data={allData} />
    </div>
  );
};

export default HistoryOfBlessing;
