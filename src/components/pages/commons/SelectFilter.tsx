"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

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
  paramKey: string;
  value?: string;
  className?: string;
  itemsClassName?: string;
  isDeleteAllOldParams?: boolean;
}

export const SelectFilter = ({
  label,
  items,
  paramKey,
  value,
  className,
  itemsClassName,
  isDeleteAllOldParams = true,
}: SelectFilterProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleValueChange = (newValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (isDeleteAllOldParams) {
      const keys = Array.from(params.keys());
      keys.forEach((key) => {
        if (key !== paramKey) {
          params.delete(key);
        }
      });
    }
    params.set(paramKey, newValue);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Select value={value} onValueChange={handleValueChange}>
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
