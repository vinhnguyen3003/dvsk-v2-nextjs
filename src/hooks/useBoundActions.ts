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
import {
  clearMarketPlaceProps,
  setMarketPlaceProps,
} from "@/reduxs/MarketPlaceSlice";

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

      //Market Place
      setMarketPlaceProps,
      clearMarketPlaceProps,
    },
    dispatch,
  );
};
