import React from "react";
import Image from "next/image";
import { Button } from "../ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

const PatternButton = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <Button
      className={cn(
        "relative text-[#7F5900] hover:opacity-90 transition-all px-2 py-1 object-cover rounded-sm overflow-hidden",
        className,
      )}
      size="default"
    >
      {children}
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/quarter-tag.png`}
        alt="pattern"
        width={50}
        height={20}
        className="absolute inset-0 w-full h-full z-[-1]"
      />
    </Button>
  );
};

export default PatternButton;
