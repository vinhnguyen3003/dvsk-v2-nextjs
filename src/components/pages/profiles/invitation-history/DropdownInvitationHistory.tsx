"use client";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import SearchTool from "./features/SearchTool";

const DropdownInvitationHistory = () => {
  return (
    <div className="flex w-full flex-col gap-4 md:flex-row">
      <DatePickerWithRange className="w-full text-lg md:w-1/5" />
      <SearchTool />
    </div>
  );
};

export default DropdownInvitationHistory;
