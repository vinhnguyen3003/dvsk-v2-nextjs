"use client";

import { useState } from "react";
import { parse } from "date-fns";
import DropdownInvitationHistory from "./DropdownInvitationHistory";
import TableInvitationHistory from "./TableInvitationHistory";

const InvitationHistory = () => {
  const [allData] = useState([
    {
      id: 1,
      username: "KhoaHocc",
      inviteeId: "0x3a2b5c78e...",
      time: "27/02/2025 20:50",
    },
    {
      id: 2,
      username: "KhoaHocc1",
      inviteeId: "0x3a2b5c78e...",
      time: "27/02/2025 20:50",
    },
    {
      id: 3,
      username: "Alice",
      inviteeId: "0x111111111...",
      time: "26/02/2025 14:30",
    },
    {
      id: 4,
      username: "Bob",
      inviteeId: "0x222222222...",
      time: "30/01/2025 09:15",
    },
  ]);

  const [filteredData, setFilteredData] = useState(allData);

  const handleSelect = (filter: {
    startDate?: string;
    endDate?: string;
    name?: string;
  }) => {
    console.log("Selected filters:", filter);

    const result = allData.filter((item) => {
      if (
        filter.name &&
        !item.username.toLowerCase().includes(filter.name.toLowerCase())
      ) {
        return false;
      }

      if (filter.startDate && filter.endDate) {
        const s = parse(filter.startDate, "dd/MM/yyyy", new Date());
        const e = parse(filter.endDate, "dd/MM/yyyy", new Date());
        const itemDate = parse(item.time, "dd/MM/yy HH:mm", new Date());

        if (itemDate < s || itemDate > e) {
          return false;
        }
      } else if (filter.startDate) {
        const s = parse(filter.startDate, "dd/MM/yyyy", new Date());
        const itemDate = parse(item.time, "dd/MM/yy HH:mm", new Date());
        if (itemDate < s) return false;
      } else if (filter.endDate) {
        const e = parse(filter.endDate, "dd/MM/yyyy", new Date());
        const itemDate = parse(item.time, "dd/MM/yy HH:mm", new Date());
        if (itemDate > e) return false;
      }

      return true;
    });

    setFilteredData(result);
  };

  return (
    <div className="space-y-4 p-4">
      <DropdownInvitationHistory onSelect={handleSelect} />
      <TableInvitationHistory data={filteredData} />
    </div>
  );
};

export default InvitationHistory;
