//BranchManagement.tsx
"use client";

import DropdownBranchManagement from "./DropdownBranchManagement";
import TableBranchManagement from "./TableBranchManagement";
import TitleTag from "@/components/commons/TitleTag";
import BranchManagementBackground from "./BranchManagementBackground";
import BackToBtn from "../../commons/BackToBtn";

const BranchManagement = () => {
  const allData = [
    {
      id: 1,
      username: "KhoaHocc",
      level: "F1",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 2,
      username: "KhoaHocc1",
      level: "F2",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 3,
      username: "KhoaHocc2",
      level: "F3",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 4,
      username: "KhoaHocc3",
      level: "F4",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 5,
      username: "KhoaHocc4",
      level: "F5",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 6,
      username: "KhoaHocc",
      level: "F1",
      commission: 12.5,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 7,
      username: "KhoaHocc1",
      level: "F2",
      commission: 12.5,
      inviteeId: "0x3a2b5c7f8e...",
    },
  ];

  return (
    <div className="relative z-10 px-4 py-[100px] md:px-6">
      <BranchManagementBackground />
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>QUẢN LÝ NHÁNH</TitleTag>
      </div>
      <div className="mb-4">
        <DropdownBranchManagement />
      </div>

      <TableBranchManagement data={allData} />
    </div>
  );
};

export default BranchManagement;
