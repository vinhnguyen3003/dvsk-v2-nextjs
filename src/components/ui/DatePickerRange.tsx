"use client";

import { CalendarIcon } from "@radix-ui/react-icons";
import { addDays, format } from "date-fns";
import { vi } from "date-fns/locale";
import { X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { DateRange } from "react-day-picker";

import { Button } from "@/components/ui/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { cn } from "@/utils";
import { DD_MM_YYYY } from "@/utils/datetime";
import { Calendar } from "./Calendar";

export function DatePickerWithRange({
  className,
  buttonClassName,
  rangeDays = 7,
}: React.HTMLAttributes<HTMLDivElement> & {
  buttonClassName?: string;
  rangeDays?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get initial dates from URL if they exist
  const [date, setDate] = React.useState<DateRange | undefined>(() => {
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");

    if (fromParam) {
      return {
        from: new Date(fromParam),
        to: toParam
          ? new Date(toParam)
          : addDays(new Date(fromParam), rangeDays),
      };
    }
    return {
      from: undefined,
      to: undefined,
    };
  });

  // Update URL when date changes
  React.useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (date?.from) {
      params.set("from", date.from.toISOString().split("T")[0]);
    } else {
      params.delete("from");
    }

    if (date?.to) {
      params.set("to", date.to.toISOString().split("T")[0]);
    } else {
      params.delete("to");
    }

    // Update URL without reloading the page
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [date, pathname, router, searchParams]);

  // Handle date selection
  const handleSelect = (newDate: DateRange | undefined) => {
    setDate(newDate);
  };
  const handleResetSelect = () => {
    setDate({ from: undefined, to: undefined });
    router.push(pathname, { scroll: false });
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <div className="flex items-center">
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant="outline"
              className={cn(
                "w-full justify-start bg-white text-left font-normal",
                !date && "text-muted-foreground",
                buttonClassName,
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, DD_MM_YYYY)} -{" "}
                    {format(date.to, DD_MM_YYYY)}
                  </>
                ) : (
                  format(date.from, DD_MM_YYYY)
                )
              ) : (
                <span>Từ ngày tới ngày</span>
              )}
            </Button>
          </PopoverTrigger>
          {(date?.from || date?.to) && (
            <Button
              variant="ghost"
              onClick={handleResetSelect}
              className="relative right-0 top-0 p-2 hover:bg-gray-100"
            >
              <X />
            </Button>
          )}
        </div>
        <PopoverContent className="w-auto bg-white p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            locale={vi}
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleSelect}
            numberOfMonths={2}
            className="font-garamond"
            classNames={{
              day_range_start: "bg-[#6B0E01] text-white",
              day_range_end: "bg-[#6B0E01] text-white",
              day_range_middle: "bg-[#F6DFA9]",
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
