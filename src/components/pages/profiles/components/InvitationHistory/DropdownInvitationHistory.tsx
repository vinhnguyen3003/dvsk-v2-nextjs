"use client";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useState } from "react";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Input } from "@/components/ui/Input";

interface DropdownProps {
  onSelect: (filter: {
    startDate?: string;
    endDate?: string;
    name?: string;
  }) => void;
}

const DropdownInvitationHistory = ({ onSelect }: DropdownProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [name, setName] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleApply = () => {
    onSelect({
      startDate: startDate ? format(startDate, "dd/MM/yyyy") : undefined,
      endDate: endDate ? format(endDate, "dd/MM/yyyy") : undefined,
      name: name || undefined,
    });
    setIsOpen(false);
  };

  const formattedDateRange =
    startDate && endDate
      ? `${format(startDate, "dd/MM/yyyy")} - ${format(endDate, "dd/MM/yyyy")}`
      : "Từ ngày tới ngày ⌄";

  return (
    <div className="flex gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>
            {formattedDateRange}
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
          </DropdownMenuContent>
        )}
      </DropdownMenu>

      <Input
        type="text"
        placeholder="Tìm kiếm theo tên"
        className="w-full rounded border px-3 py-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Button className="w-1/6" onClick={handleApply}>
        Áp dụng
      </Button>
    </div>
  );
};

export default DropdownInvitationHistory;
