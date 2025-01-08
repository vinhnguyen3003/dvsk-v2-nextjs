"use client";

import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm"
      className="h-11 w-full border border-solid border-[#6B7F82] bg-[#F4F4ED80] placeholder:italic placeholder:text-[#A2AFB1] md:h-14"
    />
  );
};

export default SearchTool;
