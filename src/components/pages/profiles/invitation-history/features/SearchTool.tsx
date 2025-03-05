import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="w-1/2 rounded border border-[#6B0E01] text-xl placeholder:text-[#6B0E01] md:ml-[50px] md:w-[1310px] md:py-3"
    />
  );
};

export default SearchTool;
