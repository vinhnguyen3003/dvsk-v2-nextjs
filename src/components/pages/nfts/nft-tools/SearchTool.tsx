"use client";

import React, { ChangeEvent } from "react";
import { Input } from "@/components/ui/Input";
import { debounce } from "@/utils";

const SearchTool = () => {
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {};

  return (
    <Input
      type="search"
      placeholder="Tìm kiếm"
      className="h-11 w-full border border-solid border-[#6B7F82] bg-[#F4F4ED80] placeholder:italic placeholder:text-[#A2AFB1] md:h-14"
      onChange={handleSearch}
    />
  );
};

export default SearchTool;
