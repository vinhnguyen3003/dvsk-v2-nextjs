import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/Dialog";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const LoadingModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  /* eslint-disable */
  const handlePreventCloseDialog = (e: any) => {
    e.preventDefault();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onInteractOutside={handlePreventCloseDialog}
        onEscapeKeyDown={handlePreventCloseDialog}
        showCloseButton={false}
        className="flex h-[500px] w-[500px] flex-col items-center justify-center gap-0 border-none bg-transparent outline-none ring-0"
      >
        <DialogHeader>
          <DialogTitle className="hidden" />
          <DialogDescription className="hidden" />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
            alt="logo"
            layout="responsive"
            width={400}
            height={400}
            className="object-contain"
          />
        </DialogHeader>
        <div className="flex w-8 flex-row flex-nowrap items-center justify-between">
          {Array.from({ length: 4 }).map((_, index) => (
            <span
              key={index}
              className={`animate-grow h-7 w-1 bg-whiteBase delay-[${index * 150}ms]`}
            />
          ))}
          <div className="" />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoadingModal;
