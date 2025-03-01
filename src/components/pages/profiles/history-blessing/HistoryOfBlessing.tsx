//HistoryOfBlessing.tsx
"use client";
import { useState } from "react";
import DropdownHistoryOfBlessing from "./DropdownHistoryOfBlessing";
import TableHistoryOfBlessing from "./TableHistoryOfBlessing";

const allData = [
  { id: 1, amount: 200, status: "Đã nhận", time: "28/02/2025" },
  { id: 2, amount: 500, status: "Đang chờ", time: "26/02/2025" },
  { id: 3, amount: 100, status: "Đã nhận", time: "20/02/2025" },
  { id: 4, amount: 300, status: "Thất bại", time: "15/02/2025" },
];

const HistoryOfBlessing = () => {
  const [filteredData, setFilteredData] = useState(allData);

  const handleFilter = (startDate: string, endDate: string) => {
    const filtered = allData.filter((item) => {
      const itemDate = new Date(item.time.split("/").reverse().join("-"));
      const start = new Date(startDate.split("/").reverse().join("-"));
      const end = new Date(endDate.split("/").reverse().join("-"));
      return itemDate >= start && itemDate <= end;
    });
    setFilteredData(filtered);
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-end">
        <DropdownHistoryOfBlessing onSelect={handleFilter} />
      </div>
      <TableHistoryOfBlessing data={filteredData} />
    </div>
  );
};

export default HistoryOfBlessing;
