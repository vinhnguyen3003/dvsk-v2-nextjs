"use client";

import React from "react";
import { Copy } from "lucide-react";
import { useHandleCopy } from "@/hooks/useHandleCopy";
import { cn } from "@/utils";

const CopyButton = ({
  value = "",
  className,
}: {
  value?: string;
  className?: string;
}) => {
  const [handleCopy] = useHandleCopy();

  if (!value) return;

  return (
    <span onClick={() => handleCopy(value)}>
      <Copy
        width={16}
        height={16}
        className={cn("cursor-pointer text-[#6B0E01]", className)}
      />
    </span>
  );
};

export default CopyButton;
