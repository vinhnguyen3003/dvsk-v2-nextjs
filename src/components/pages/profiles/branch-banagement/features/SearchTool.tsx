import { Input } from "@/components/ui/Input";

const SearchTool = () => {
  return (
    <Input
      type="search"
      placeholder="Tìm kiếm theo tên"
      className="mx-4 mt-2 h-[48px] w-[93%] rounded border border-red-500 px-4 py-3 text-xl placeholder:text-gray-600 xl:mt-0 2xl:w-[720px]"
    />
  );
};

export default SearchTool;
