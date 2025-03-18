"use client";

import { Search } from "lucide-react";
import { useEffect } from "react";

import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { debounce } from "@/utils";

const SearchBranch = () => {
  const { setProfileProps } = useBoundActions();

  const debouncedSearch = debounce((value) => {
    setProfileProps({
      branchManagementSearchKeyword: value as string,
    });
  }, 500);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    return () => {
      setProfileProps({
        branchManagementSearchKeyword: "",
      });
    };
  }, []);

  return (
    <Input
      placeholder="Tìm kiếm"
      className="h-12 w-full rounded border border-solid border-[#6B0E01] bg-whiteBase placeholder:text-lg placeholder:text-[#082C66] md:text-lg"
      startIcon={Search}
      onChange={handleSearch}
    />
  );
};

export default SearchBranch;
