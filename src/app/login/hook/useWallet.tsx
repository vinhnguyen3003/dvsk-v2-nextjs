import { getLinkedWalletAccountProfile, linkWallet } from "@/apis/wallet.api";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { setWalletProps } from "@/reduxs/WalletSlice";

export const useLinkWallet = () => {
  const dispatch = useAppDispatch();
  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const { walletAddress, loading, linked, userId, code, referrerCode, origin } =
    useAppSelector((state) => state.wallet);

  const handleChangeWalletAddress = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch(setWalletProps({ walletAddress: e.target.value }));
  };

  const handleLinkWallet = async () => {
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
  const handleGetLinkWalletAccountProfile = async () => {
    dispatch(setWalletProps({ loading: true }));
    const res = await getLinkedWalletAccountProfile();

    if (res.success) {
      dispatch(
        setWalletProps({
          userId: res.data.userId,
          code: res.data.code,
          referrerCode: res.data.referrerCode,
          origin: res.data.origin,
        }),
      );
      showSuccessMessage({ description: "Profile loaded" });
    } else {
      showErrorMessage({
        description: res.message || "Failed to fetch profile",
      });
    }

    dispatch(setWalletProps({ loading: false }));
  };

  return {
    walletAddress,
    loading,
    linked,
    userId,
    code,
    referrerCode,
    origin,
    handleGetLinkWalletAccountProfile,
    handleChangeWalletAddress,
    handleLinkWallet,
  };
};
