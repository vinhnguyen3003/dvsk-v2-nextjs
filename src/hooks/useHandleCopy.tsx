"use client";

import { useState } from "react";
import { toast } from "@/hooks/useToast";
import { isProduction } from "@/constants/commons";

export const useHandleCopy = (): [(text: string) => void, boolean] => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setIsCopied(true);
          toast({
            duration: 2000,
            description: "Copied to clipboard",
            status: "success",
          });
        })
        .catch((error) => {
          if (!isProduction)
            console.error("Error copying to clipboard:", error);
          fallbackCopyToClipboard(text);
        })
        .finally(() => {
          setIsCopied(false);
        });
    } else {
      fallbackCopyToClipboard(text);
    }
  };

  const fallbackCopyToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand("copy");
      if (successful) {
        setIsCopied(true);
        toast({
          duration: 2000,
          title: "Copied to clipboard",
          status: "success",
        });
      } else {
        throw new Error("Copy command was unsuccessful");
      }
    } catch (err) {
      if (!isProduction)
        console.error("Fallback copy to clipboard failed:", err);
      toast({
        title: "Error",
        variant: "destructive",
        duration: 2000,
        description: "Failed to copy to clipboard",
      });
    } finally {
      document.body.removeChild(textArea);
      setIsCopied(false);
    }
  };

  return [handleCopy, isCopied];
};
