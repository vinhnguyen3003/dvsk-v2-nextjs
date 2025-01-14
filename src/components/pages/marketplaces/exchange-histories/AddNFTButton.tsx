import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { CONTRACT_ADDRESS, E_NETWORK_ID } from "@/constants/web3";
import { isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { WEB3_ERROR_PATTERN } from "@/constants/message";

const AddNFTButton = ({ tokenId }: { tokenId: number | undefined }) => {
  const { chainId } = useAccount();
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
    <Button
      loading={isAddingNFT}
      disabled={isAddingNFT}
      variant="primary"
      size="auto"
      className="w-fit min-w-24 gap-1 lg:px-4"
      onClick={handleAddNFT}
    >
      <Plus width={24} height={24} />
      {!isAddingNFT && "NFT"}
    </Button>
  );
};

export default AddNFTButton;
