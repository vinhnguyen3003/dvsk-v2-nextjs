"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";

const DropdownInvitationHistory = () => {
  return (
    <div className="flex h-auto w-full items-center justify-center gap-4 md:w-fit xl:h-[48px]">
      <DatePickerWithRange
        className="w-full text-lg"
        buttonClassName="h-[48px]"
      />
    </div>
  );
};

export default DropdownInvitationHistory;
