"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import SearchTool from "./features/SearchTool";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

const DropdownBranchManagement = () => {
  return (
    <div className="flex w-full flex-col gap-4 md:flex-row">
      {/* Phần bên trái */}
      <div className="flex w-full flex-col items-stretch gap-4 md:w-1/2 md:flex-row">
        <Select>
          <SelectTrigger className="h-full w-full border-2 border-black bg-blue-100 md:w-1/3">
            <SelectValue placeholder="Chọn nhánh" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dogbiker">Nhánh Dogbiker</SelectItem>
            <SelectItem value="branch2">Chi nhánh 2</SelectItem>
          </SelectContent>
        </Select>

        <div className="border-black-600 flex h-full w-full items-center rounded-md border border-solid bg-blue-100 p-2 md:w-1/3">
          Doanh số: 7689
        </div>

        <div className="border-black-600 flex h-full w-full items-center rounded-md border border-solid bg-blue-100 p-2 md:w-1/3">
          Tổng số thành viên: 11
        </div>
      </div>

      {/* Phần bên phải */}
      <div className="flex w-full flex-col items-stretch gap-4 md:w-1/2 md:flex-row">
        <DatePickerWithRange className="h-full w-full text-lg md:w-2/5" />

        <SearchTool />
      </div>
    </div>
  );
};

export default DropdownBranchManagement;
