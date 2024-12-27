import React from "react";
import { Button } from "@/components/ui/Button";

const StarFilterTool = () => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
      <span className="hidden whitespace-nowrap text-lg italic text-[#6B0E01] sm:block lg:text-2xl">
        Sức mạnh
      </span>
      <div className="flex w-full flex-wrap gap-3 sm:w-fit sm:flex-nowrap">
        <Button variant="primary" size="auto" className="flex-1 sm:flex-none">
          Tất cả
        </Button>
        <Button
          variant="outline"
          size="auto"
          className="flex-1 border-[#6B7F82] bg-[#F4F4ED] text-[#6B7F82] sm:flex-none"
        >
          5 sao
        </Button>
        <Button
          variant="outline"
          size="auto"
          className="flex-1 border-[#6B7F82] bg-[#F4F4ED] text-[#6B7F82] sm:flex-none"
        >
          4 sao
        </Button>
        <Button
          variant="outline"
          size="auto"
          className="flex-1 border-[#6B7F82] bg-[#F4F4ED] text-[#6B7F82] sm:flex-none"
        >
          3 sao
        </Button>
      </div>
    </div>
  );
};

export default StarFilterTool;
