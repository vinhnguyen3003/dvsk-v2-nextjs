"use client";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/Select";
import { cn } from "@/utils";
import { PackageName } from "@/types/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { PACKAGE_NAME_LABELS } from "@/constants/message";

interface FilterByNameProps {
  className?: string;
  onValueChange?: (value: PackageName) => void;
}

const FilterByName = ({ className, onValueChange }: FilterByNameProps) => {
  const packageOptions = Object.values(PackageName);
  const { storeSetFilterBy } = useBoundActions();

  const handleChangeFilterByName = (value: string) => {
    storeSetFilterBy({ name: value });
    onValueChange?.(value as PackageName);
  };

  return (
    <div className={cn(className)}>
      <Select
        onValueChange={handleChangeFilterByName}
        defaultValue={PackageName.MilitaryCard}
      >
        <SelectTrigger className="w-full justify-start border-2 border-[#6B0E01] bg-white text-left font-normal text-[#082C66]">
          <SelectValue placeholder="Chọn gói" />
        </SelectTrigger>
        <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
          {packageOptions.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              {PACKAGE_NAME_LABELS[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default FilterByName;
