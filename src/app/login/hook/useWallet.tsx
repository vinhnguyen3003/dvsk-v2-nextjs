import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { setWalletProps } from "@/reduxs/WalletSlice";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { linkWallet } from "@/apis/wallet.api";
import { getCookie } from "cookies-next";
import { ACCESS_TOKEN } from "@/constants/auth";

export const useLinkWallet = () => {
  const dispatch = useAppDispatch();
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { walletAddress, loading, linked } = useAppSelector(
    (state) => state.wallet,
  );

  const handleChangeWalletAddress = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch(setWalletProps({ walletAddress: e.target.value }));
  };

  const handleLinkWallet = async () => {
    const accessToken = await getCookie(ACCESS_TOKEN);
    console.log(accessToken);
    if (!walletAddress) {
      showErrorMessage({ description: "Wallet address is required" });
      return;
    }

    dispatch(setWalletProps({ loading: true }));

    const res = await linkWallet(walletAddress);
    console.log(res);

    if (res.success) {
      showSuccessMessage({ description: "Wallet linked successfully" });
      dispatch(setWalletProps({ linked: true }));
    } else {
      showErrorMessage({ description: res.message || "Failed to link wallet" });
    }

    dispatch(setWalletProps({ loading: false }));
  };

  return {
    walletAddress,
    loading,
    linked,
    handleChangeWalletAddress,
    handleLinkWallet,
  };
};
