"use client";

import React, { useState } from "react";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { useAppSelector } from "@/hooks/store";
import { CONTRACT_ADDRESS, E_NETWORK_ID } from "@/constants/web3";
import { useBoundActions } from "@/hooks/useBoundActions";
import { WEB3_ERROR_PATTERN } from "@/constants/message";

const AddNftBtn = () => {
  const { setGiftboxProps } = useBoundActions();
  const { chainId } = useAccount();
  const tokenId = useAppSelector(
    (state) => state.giftbox.nftDialogData?.giftboxData?.tokenId,
  );
  const [isAddingNFT, setIsAddingNFT] = useState(false);

  const handleAddNFT = async () => {
    if (tokenId === undefined || !chainId) return;

    setIsAddingNFT(true);

    const web3 = window.ethereum;
    const address = CONTRACT_ADDRESS.NFT[chainId as E_NETWORK_ID];

    try {
      await web3.request({ method: "eth_requestAccounts" });
      await web3.request({
        method: "wallet_watchAsset",
        params: {
          type: "ERC1155",
          options: {
            address,
            symbol: "NFT",
            decimals: 18,
            tokenId: String(tokenId),
          },
        },
      });
      toast({
        description: "Thêm NFT thành công",
        status: "success",
      });
      setGiftboxProps({
        isShowNftDialog: false,
      });
      /* eslint-disable */
    } catch (error: any) {
      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else {
        toast({
          description: "Thêm NFT thất bại",
          status: "error",
        });
      }
      if (!isProduction)
        console.error("Error adding token to MetaMask:", error);
    }
    setIsAddingNFT(false);
  };

  return (
    <div className="absolute bottom-[2%] left-0 z-10 flex w-full justify-center xl:bottom-[4%]">
      <Button
        variant="primary"
        size="auto"
        loading={isAddingNFT}
        disabled={isAddingNFT}
        onClick={handleAddNFT}
      >
        Thêm NFT
      </Button>
    </div>
  );
};

export default AddNftBtn;
