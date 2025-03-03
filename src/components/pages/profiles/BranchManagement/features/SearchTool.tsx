import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="h-full w-3/5 rounded border border-red-500 px-4 py-3 text-xl placeholder:text-gray-600"
    />
  );
};

export default SearchTool;
