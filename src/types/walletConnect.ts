import type { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";

export interface IWalletConnectState {
  isOpenModalConnectWallet: boolean;
  walletSelected: E_CONNECTOR_DISPLAY_NAMES;
  isOpenModalWalletTools: boolean;
  userWallet: string;
  userSignature: string;
  isShowSignAndConnect: boolean;
  isConnecting: boolean;
}

export interface IWalletConnectStateForData {
  isOpenModalConnectWallet?: boolean;
  walletSelected?: E_CONNECTOR_DISPLAY_NAMES;
  isOpenModalWalletTools?: boolean;
  userWallet?: string;
  userSignature?: string;
  isShowSignAndConnect?: boolean;
  isConnecting?: boolean;
}
