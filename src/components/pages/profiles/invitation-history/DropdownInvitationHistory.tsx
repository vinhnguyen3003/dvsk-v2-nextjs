"use client";

import SearchTool from "./features/SearchTool";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";

const DropdownInvitationHistory = () => {
  return (
    <div className="flex h-auto w-full flex-row justify-start gap-4 md:ml-12 md:h-[48px] md:w-[1600px]">
      <DatePickerWithRange className="w-1/2 text-lg md:w-[198px]" />
      <SearchTool />
    </div>
  );
};

export default DropdownInvitationHistory;
