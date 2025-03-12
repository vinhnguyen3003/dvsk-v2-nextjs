import Image from "next/image";
import React from "react";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { FileText } from "lucide-react";
import { cn } from "@/utils";

const NoResultsDisplay = ({
  className,
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("relative mt-10 h-[450px] w-full md:h-[700px]", className)}
    >
      <div className="absolute h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/no-data-image.png`}
          alt="no-data"
          fill
          className="z-0 object-cover"
        />
        <div className="absolute h-full w-full bg-black/80" />
      </div>
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center">
        <FileText className="h-16 w-16 text-white lg:h-24 lg:w-24" />
        <div className="font-garamond text-2xl font-bold text-white">
          Không có dữ liệu
        </div>
      </div>
    </div>
  );
};

export default NoResultsDisplay;
