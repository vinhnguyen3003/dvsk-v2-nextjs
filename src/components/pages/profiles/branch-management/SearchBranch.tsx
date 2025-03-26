"use client";

import { Search } from "lucide-react";
import { useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { debounce } from "@/utils";
import { useAppSelector } from "@/hooks/store";

const SearchBranch = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { setProfileProps } = useBoundActions();
  const branchManagementSearchKeyword = useAppSelector(
    (state) => state.profile.branchManagementSearchKeyword,
  );

  const debouncedSearch = useCallback(
    debounce((value) => {
      setProfileProps({ branchManagementSearchKeyword: String(value) });
    }, 100),
    [],
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    debouncedSearch(value);

    const params = new URLSearchParams(searchParams.toString());
    const search = params.get("search");

    if (!value) {
      params.delete("search");
    } else if (search !== value) {
      params.set("search", value);
    }

    router.push(`?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    const search = searchParams.get("search");
    if (search && search !== branchManagementSearchKeyword) {
      setProfileProps({ branchManagementSearchKeyword: search });
    }
  }, [searchParams, branchManagementSearchKeyword]);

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
      value={branchManagementSearchKeyword}
      onChange={handleSearch}
    />
  );
};

export default SearchBranch;
