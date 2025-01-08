import { isProduction } from "./commons";

export enum E_NETWORK_ID {
  BSC_TESTNET = 97,
  BSC_MAINNET = 56,
  ETH_TESTNET = 11155111,
  ETH_MAINNET = 1,
}

export const CHAIN_ID = isProduction
  ? E_NETWORK_ID.BSC_MAINNET
  : E_NETWORK_ID.BSC_TESTNET;

export enum E_CONNECTOR_DISPLAY_NAMES {
  METAMASK = "MetaMask",
  WALLET_CONNECT = "WalletConnect",
  UNKNOWN = "unknown",
  INJECTED = "Injected",
}
export const FUNCTION_NAME = {
  BALANCE_OF: "balanceOf",
};
