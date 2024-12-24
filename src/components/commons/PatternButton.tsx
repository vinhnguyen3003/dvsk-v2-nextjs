import React from "react";
import Image from "next/image";
import { Button } from "../ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

const PatternButton = ({
  children,
  className,
  size = "sm",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "lg";
}) => {
  return (
    <Button
      className={cn(
        "relative overflow-hidden rounded-sm object-cover px-2 py-1 text-[#7F5900] transition-all hover:opacity-90",
        className,
      )}
      size="default"
    >
      {children}
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/${size === "sm" ? "small-dowload-btn-bg.svg" : "big-dowload-btn-bg.svg"}`}
        alt="btn-bg"
        width={260}
        height={45}
        className="absolute inset-0 z-[-1] h-full w-full object-contain object-center"
      />
    </Button>
  );
};

export default PatternButton;
