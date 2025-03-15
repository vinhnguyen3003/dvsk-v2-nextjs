"use client";

import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import DropdownBranchManagement from "./DropdownBranchManagement";
import MobileTableBranchManagement from "./MobileTableBranchManagement";
import TableBranchManagement from "./TableBranchManagement";

const BranchManagementMainContent = () => {
  return (
    <div className="relative z-10 h-full min-h-[1400px] px-4 py-[100px] xl:px-6">
      <BackToBtn />
      <div className="mb-16 flex items-center justify-center">
        <TitleTag>QUẢN LÝ NHÁNH</TitleTag>
      </div>
      <div className="container">
        <DropdownBranchManagement />
        <div className="hidden sm:block">
          <TableBranchManagement />
        </div>
        <div className="block sm:hidden">
          <MobileTableBranchManagement />
        </div>
      </div>
    </div>
  );
};

export default BranchManagementMainContent;
