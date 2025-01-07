import { bindActionCreators } from "redux";
import { useAppDispatch } from "@/hooks/store";
import { clearHeaderProps, setHeaderProps } from "@/reduxs/HeaderSlice";
import {
  clearCharacterProps,
  setCharacterProps,
} from "@/reduxs/CharacterSlice";
import {
  clearWalletConnectProps,
  setWalletConnectProps,
} from "@/reduxs/WalletConnectSlice";

export const useBoundActions = () => {
  const dispatch = useAppDispatch();

  return bindActionCreators(
    {
      // Header
      setHeaderProps,
      clearHeaderProps,

      //Character
      setCharacterProps,
      clearCharacterProps,

      // Wallet Conenct
      setWalletConnectProps,
      clearWalletConnectProps,
    },
    dispatch,
  );
};
