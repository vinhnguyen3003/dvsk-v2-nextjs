"use client";

import { useState } from "react";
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
      username: "KhoaHocc12",
      inviteeId: "0x111111111...",
      time: "26/02/2025 14:30",
    },
    {
      id: 4,
      username: "KhoaHocc134",
      inviteeId: "0x222222222...",
      time: "30/01/2025 09:15",
    },
  ]);

  return (
    <div className="space-y-4 p-4">
      <DropdownInvitationHistory />
      <TableInvitationHistory data={allData} />
    </div>
  );
};

export default InvitationHistory;
