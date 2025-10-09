import { linkWallet } from "@/apis/wallet.api";
import { toast } from "./useToast";
import { isProduction } from "@/constants/commons";

export const useLinkWalletForLoggedInUser = () => {
  const handleLinkWalletForLoggedInUser = async (walletAddress: string) => {
    try {
      await linkWallet(walletAddress);
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        description: "Liên kết ví thất bại, vui lòng thử lại.",
        status: "error",
      });
    }
  };

  return { handleLinkWalletForLoggedInUser };
};
