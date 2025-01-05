"use client";

import React, { ChangeEvent, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { debounce } from "@/utils";
import { useAppDispatch } from "@/hooks/store";
import { setCharacterProps } from "@/reduxs/CharacterSlice";

const SearchTool = () => {
  const dispatch = useAppDispatch();
  const debouncedSearch = debounce((value) => {
    dispatch(
      setCharacterProps({
        searchKeyword: value as string,
      }),
    );
  }, 500);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    return () => {
      dispatch(
        setCharacterProps({
          searchKeyword: "",
        }),
      );
    };
  }, []);

  return (
    <Input
      type="search"
      placeholder="Tìm kiếm"
      className="h-11 w-full border border-solid border-[#6B7F82] bg-[#F4F4ED80] text-lg placeholder:italic placeholder:text-[#A2AFB1] md:h-14"
      onChange={handleSearch}
    />
  );
};

export default SearchTool;
