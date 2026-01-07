"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { cn } from "@/utils";

interface SelectFilterProps {
  label: string;
  items: Array<{
    value: string;
    label: string;
  }>;
  value?: string;
  onChange: (value: string) => void;
  className?: string;
  itemsClassName?: string;
}

export const SelectFilter = ({
  label,
  items,
  value,
  onChange,
  className,
  itemsClassName,
}: SelectFilterProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={cn(
          "h-[48px] w-1/3 flex-grow border border-[#6B0E01] bg-[#F4F4ED] text-base text-[#082C66] lg:w-[100px] lg:text-lg",
          className,
        )}
      >
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
        {items.map((item) => (
          <SelectItem
            key={item.value}
            value={item.value}
            className={itemsClassName}
          >
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
