import { linkWallet } from "@/apis/wallet.api";
import { toast } from "./useToast";
import { isProduction } from "@/constants/commons";
import { useReCaptcha } from "next-recaptcha-v3";

export const useLinkWalletForLoggedInUser = () => {
  const { executeRecaptcha } = useReCaptcha();

  const handleLinkWalletForLoggedInUser = async (walletAddress: string) => {
    try {
      const token = await executeRecaptcha("link_wallet_for_logged");

      await linkWallet(walletAddress, token);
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
