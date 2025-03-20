"use client";
import React, { ChangeEvent, useEffect } from "react";

import { Input } from "@/components/ui/Input";
import { debounce } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";

const NftSearchInput = () => {
  const { setProfileProps } = useBoundActions();

  const debouncedSearch = debounce((value) => {
    setProfileProps({
      searchKeyword: value as string,
    });
  }, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    return () => {
      setProfileProps({
        searchKeyword: "",
      });
    };
  }, []);

  return (
    <Input
      onChange={handleSearch}
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="h-11 w-full border border-solid border-[#6B7F82] bg-[#F4F4ED80] placeholder:text-xl placeholder:italic placeholder:text-[#A2AFB1] md:h-14"
    />
  );
};

export default NftSearchInput;
