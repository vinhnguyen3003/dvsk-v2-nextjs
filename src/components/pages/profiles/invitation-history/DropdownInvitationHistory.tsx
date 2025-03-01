"use client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import { useState } from "react";

const DropdownInvitationHistory = () => {
  const [name, setName] = useState("");

  return (
    <div className="flex gap-4">
      <DatePickerWithRange className="w-[250px] text-lg" />

      <Input
        type="text"
        placeholder="Tìm kiếm theo tên"
        className="text-lx w-full rounded border px-4 py-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};

export default DropdownInvitationHistory;
