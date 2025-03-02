"use client";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import SearchTool from "./features/SearchTool";

const DropdownInvitationHistory = () => {
  return (
    <div className="flex w-full gap-4">
      <DatePickerWithRange className="w-[250px] text-lg" />

      <SearchTool />
    </div>
  );
};

export default DropdownInvitationHistory;
