"use client";

import React from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftGiftCardBackground from "./NftGiftCardBackground";
import NftTagName from "./NftTagName";
import NftSkill from "./NftSkill";
import NftCharacter from "./NftCharacter";
import AddNftBtn from "./AddNftBtn";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { CURRENT_CHARACTER_LIST } from "@/constants/character";

const NftGiftCardDialog = () => {
  const { setGiftboxProps } = useBoundActions();
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);
  const nftData = CURRENT_CHARACTER_LIST.find(
    (character) => Number(character.id) === nftDialogData?.giftboxData.tokenId,
  );

  const isShowNftDialog = useAppSelector(
    (state) => state.giftbox.isShowNftDialog,
  );

  const handleOpenChange = (open: boolean) => {
    setGiftboxProps({
      isShowNftDialog: open,
    });
  };

  return (
    <Dialog open={isShowNftDialog && !!nftData} onOpenChange={handleOpenChange}>
      <DialogTitle />
      <DialogContent
        showCloseButton={false}
        className="max-h-[650px] max-w-[360px] overflow-hidden rounded-lg p-0 xl:max-h-[90vh] xl:w-[85vw] xl:max-w-[1520px]"
      >
        <NftGiftCardBackground />
        <div className="absolute inset-0 z-10 flex flex-col justify-between xl:justify-start">
          <NftTagName />
          <NftSkill />
          <div className="mb-[18%] mt-6 flex max-w-[640px] flex-col items-center gap-2 px-4 xl:mb-0 xl:pl-[2%]">
            <span className="bg-gradient-to-r from-[#FFF4A8] to-[#EBFF6C] bg-clip-text text-base font-bold italic text-transparent xl:text-3xl">
              Sở Hữu Huyền Thoại - Chinh Phục Đỉnh Cao
            </span>
            <span className="text-center text-sm font-semibold text-[#F4F4ED] xl:text-2xl">
              Bạn đã sẵn sàng vượt qua mọi thử thách và khẳng định vị thế? Sở
              hữu ngay nhân vật mạnh nhất để chinh phục đỉnh cao, đừng chần chừ
              – sức mạnh huyền thoại đang chờ bạn!
            </span>
          </div>
        </div>
        <NftCharacter />
        <AddNftBtn />
        <div
          className="absolute right-[2%] top-[2%] z-10 cursor-pointer hover:opacity-80"
          onClick={() => handleOpenChange(false)}
        >
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/close.svg`}
            alt="close-icon"
            width={24}
            height={24}
            className="h-6 w-6 object-fill object-center md:h-8 md:w-8"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NftGiftCardDialog;
