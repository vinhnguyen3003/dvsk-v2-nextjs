"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import { STATUS_MESSAGES, STATUS_CODE } from "@/constants/message";

const SelectStatus = [
  STATUS_CODE.OPENED,
  STATUS_CODE.OPEN_FAILED,
  STATUS_CODE.PURCHASED,
  STATUS_CODE.PURCHASE_FAILED,
  STATUS_CODE.PENDING,
];

const FilterByStatus = ({ className }: { className?: string }) => {
  const { storeSetFilterBy } = useBoundActions();

  const handleChangeFilterByStatus = (value: string) => {
    storeSetFilterBy({ status: value });
  };

  return (
    <div className={cn(className)}>
      <Select onValueChange={handleChangeFilterByStatus}>
        <SelectTrigger className="w-full justify-start border-2 border-[#6B0E01] bg-white text-left font-normal text-[#082C66]">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
          {SelectStatus.map((status) => (
            <SelectItem
              key={status}
              value={status}
              className="text-lg text-[#082C66] hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              {STATUS_MESSAGES[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FilterByStatus;
