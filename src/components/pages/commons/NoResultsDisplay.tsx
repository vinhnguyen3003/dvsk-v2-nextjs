import React from "react";

import { cn } from "@/utils";
import { FileText } from "lucide-react";

const NoResultsDisplay = ({
  className,
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "relative h-[400px] w-full overflow-hidden rounded-[inherit] md:h-[600px]",
        className,
      )}
    >
      <div className="absolute h-full w-full bg-[#F4F4ED]" />
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        <FileText className="h-16 w-16 text-[#6B7F82] lg:h-24 lg:w-24" />
        <div className="font-garamond text-2xl font-bold text-[#6B7F82]">
          Không có dữ liệu
        </div>
      </div>
    </div>
  );
};

export default NoResultsDisplay;
