import type { E_CONNECTOR_DISPLAY_NAMES, E_NETWORK_ID } from "@/constants/web3";

export interface IWalletConnectState {
  isOpenModalConnectWallet: boolean;
  walletSelected: E_CONNECTOR_DISPLAY_NAMES;
  isOpenModalWalletTools: boolean;
  userWallet: string;
  userSignature: string;
  isShowSignAndConnect: boolean;
  isConnecting: boolean;
  selectedChainId: E_NETWORK_ID;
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
