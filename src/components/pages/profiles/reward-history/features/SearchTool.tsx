import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="h-[48px] w-full rounded border border-[#6B0E01] px-4 py-3 text-base placeholder:text-[#6B0E01] lg:text-xl"
    />
  );
};

export default SearchTool;
