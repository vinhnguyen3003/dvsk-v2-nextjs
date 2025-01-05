"use client";

import React from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "../../ui/Dialog";
import MainLogo from "../../brands/MainLogo";
import { Button } from "../../ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const CommingSoonDialog = () => {
  const isOpenCommingSoon = useAppSelector(
    (state) => state.character.isOpenCommingSoon,
  );
  const { setCharacterProps } = useBoundActions();

  const handleOpenChange = (open: boolean) => {
    setCharacterProps({
      isOpenCommingSoon: open,
    });
  };

  return (
    <Dialog open={isOpenCommingSoon} onOpenChange={handleOpenChange}>
      <DialogTitle />
      <DialogContent showCloseButton={false} className="w-fit p-0">
        <div className="relative flex h-[340px] w-[320px] flex-col items-center justify-between overflow-hidden rounded-lg p-6 sm:h-[400px] sm:w-[400px]">
          <div className="h-[100px] w-[100px] sm:h-[140px] sm:w-[140px]">
            <MainLogo />
          </div>
          <span className="text-center text-lg font-bold text-[#000500] sm:text-3xl">
            Nhân vật đang trong quá trình phát triển
          </span>
          <span className="text-lg italic text-[#543B00] sm:text-xl">
            Vui lòng quay lại sau
          </span>
          <Button
            variant="primary"
            size="auto"
            onClick={() => handleOpenChange(false)}
          >
            Quay lại
          </Button>

          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/modal-bg.png`}
            alt="background"
            width={400}
            height={400}
            className="absolute inset-0 z-[-1] h-full w-full object-fill object-center"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommingSoonDialog;
