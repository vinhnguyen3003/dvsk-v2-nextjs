import React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/Dialog";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const LoadingModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="fixed z-[60] mt-16 flex h-auto select-none flex-col items-center justify-center gap-0 rounded-lg border-none bg-transparent p-4 shadow-lg outline-none ring-0 2xl:w-[1920px]"
        >
          <DialogHeader className="sm:h-[600px]">
            <DialogTitle className="hidden" />
            <DialogDescription className="hidden" />

            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              alt="logo"
              layout="fill"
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
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LoadingModal;
