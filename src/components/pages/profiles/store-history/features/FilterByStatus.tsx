"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/utils";
import { PACKAGE_PURCHASE_STATUS } from "@/types/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { PACKAGE_STATUS_LABELS } from "@/constants/message";

const FilterByStatus = ({ className }: { className?: string }) => {
  const { storeSetFilterBy } = useBoundActions();

  const handleChangeFilterByStatus = (value: string) => {
    storeSetFilterBy({ status: value });
  };

  return (
    <div className={cn(className)}>
      <Select onValueChange={handleChangeFilterByStatus}>
        <SelectTrigger className="w-full justify-start bg-white text-left font-normal">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
          {Object.values(PACKAGE_PURCHASE_STATUS).map((status) => (
            <SelectItem
              key={status}
              value={status}
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              {PACKAGE_STATUS_LABELS[status]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FilterByStatus;
