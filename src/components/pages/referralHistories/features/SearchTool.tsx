import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm"
      className="h-11 w-full border border-solid border-[#6B0E01] bg-[#F4F4ED] placeholder:italic placeholder:text-[#A2AFB1] md:h-12"
    />
  );
};

export default SearchTool;
