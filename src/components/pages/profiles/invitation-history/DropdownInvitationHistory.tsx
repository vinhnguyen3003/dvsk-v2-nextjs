"use client";

import SearchTool from "./features/SearchTool";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";

const DropdownInvitationHistory = () => {
  return (
    <div className="flex h-auto w-full flex-row items-center justify-center gap-4 xl:h-[48px]">
      <DatePickerWithRange
        className="w-1/2 text-lg"
        buttonClassName="h-[48px]"
      />
      <SearchTool />
    </div>
  );
};

export default DropdownInvitationHistory;
