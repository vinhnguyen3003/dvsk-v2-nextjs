"use client";

import React, { ChangeEvent, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { debounce } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";

const SearchTool = () => {
  const { setCharacterProps } = useBoundActions();

  const debouncedSearch = debounce((value) => {
    setCharacterProps({
      searchKeyword: value as string,
    });
  }, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    return () => {
      setCharacterProps({
        searchKeyword: "",
      });
    };
  }, []);

  return (
    <Input
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="h-11 w-full border border-solid border-[#6B7F82] bg-[#F4F4ED80] text-lg placeholder:text-xl placeholder:italic placeholder:text-[#A2AFB1] md:h-14"
      onChange={handleSearch}
    />
  );
};

export default SearchTool;
