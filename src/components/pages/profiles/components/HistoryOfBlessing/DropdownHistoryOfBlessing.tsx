"use client";
import { useState } from "react";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { Button } from "@/components/ui/Button";

interface DropdownProps {
  onSelect: (startDate: string, endDate: string) => void;
}

const DropdownHistoryOfBlessing = ({ onSelect }: DropdownProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleApply = () => {
    if (startDate && endDate) {
      onSelect(format(startDate, "dd/MM/yyyy"), format(endDate, "dd/MM/yyyy"));
      setIsOpen(false); // Close the dropdown after applying
    } else {
      alert("Vui lòng chọn đủ ngày bắt đầu và kết thúc");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>
          {startDate && endDate
            ? `${format(startDate, "dd/MM/yyyy")} - ${format(endDate, "dd/MM/yyyy")}`
            : "Từ ngày tới ngày ⌄"}
        </Button>
      </DropdownMenuTrigger>
      {isOpen && (
        <DropdownMenuContent className="flex flex-col gap-2 p-4">
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date as Date | null)}
            placeholderText="Chọn ngày bắt đầu"
            className="w-full rounded border px-2 py-1"
          />
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date as Date | null)}
            placeholderText="Chọn ngày kết thúc"
            className="w-full rounded border px-2 py-1"
          />
          <Button className="mt-2 w-full" onClick={handleApply}>
            Áp dụng
          </Button>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
};

export default DropdownHistoryOfBlessing;
