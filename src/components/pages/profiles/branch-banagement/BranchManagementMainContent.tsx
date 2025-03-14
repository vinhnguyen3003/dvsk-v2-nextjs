"use client";

import DropdownBranchManagement from "./DropdownBranchManagement";
import TableBranchManagement from "./TableBranchManagement";
import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import MobileTableBranchManagement from "./MobileTableBranchManagement";

const BranchManagementMainContent = () => {
  const allData = [
    {
      id: 1,
      level: "F1",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 2,
      level: "F2",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 3,
      level: "F3",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 4,
      level: "F4",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 5,
      level: "F5",
      commission: 1000,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 6,
      level: "F1",
      commission: 12.5,
      inviteeId: "0x3a2b5c7f8e...",
    },
    {
      id: 7,
      level: "F2",
      commission: 12.5,
      inviteeId: "0x3a2b5c7f8e...",
    },
  ];

  return (
    <div className="relative z-10 h-full min-h-[1400px] px-4 py-[100px] xl:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>QUẢN LÝ NHÁNH</TitleTag>
      </div>
      <div className="container">
        <DropdownBranchManagement />
        <div className="hidden sm:block">
          <TableBranchManagement data={allData} />
        </div>
        <div className="block sm:hidden">
          <MobileTableBranchManagement currentItems={allData} />
        </div>
      </div>
    </div>
  );
};

export default BranchManagementMainContent;
