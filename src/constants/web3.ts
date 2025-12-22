import { EToken } from "@/types/web3";
import { isProduction } from "./commons";
import { Address } from "viem";

export enum E_NETWORK_ID {
  BSC_TESTNET = 97,
  BSC_MAINNET = 56,
  VINACHAIN = 8678671,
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

export const DEFAULT_DECIMAL = 18;

export const CONTRACT_ADDRESS: Record<EToken, Record<number, Address>> = {
  [EToken.USC]: {
    [E_NETWORK_ID.BSC_MAINNET]: "0x151F5d74823Bd2DBD7e574706474a291Db8CAF95",
    [E_NETWORK_ID.BSC_TESTNET]: "0xd34BccbB0AE0866d16EAc857a6e5dF9dBD9f97ce",
  },
  [EToken.USDT]: {
    [E_NETWORK_ID.BSC_MAINNET]: "0x55d398326f99059ff775485246999027b3197955",
    [E_NETWORK_ID.BSC_TESTNET]: "0x70Ac99C98d0123111a4A4A32d44A9a03667Caed1",
  },
  [EToken.USDV]: {
    [E_NETWORK_ID.BSC_MAINNET]: process.env
      .NEXT_PUBLIC_USDV_CONTRACT_ADDRESS as Address,
    [E_NETWORK_ID.BSC_TESTNET]: process.env
      .NEXT_PUBLIC_USDV_CONTRACT_ADDRESS as Address,
    [E_NETWORK_ID.VINACHAIN]: process.env
      .NEXT_PUBLIC_VNC_USDV_CONTRACT_ADDRESS as Address,
  },
  [EToken.WVPC]: {
    [E_NETWORK_ID.BSC_MAINNET]: "0x7497427Eaa9c99D6084eDa6E722ADf5eec8491f8",
    [E_NETWORK_ID.BSC_TESTNET]: "0xd34BccbB0AE0866d16EAc857a6e5dF9dBD9f97ce",
    [E_NETWORK_ID.VINACHAIN]: process.env
      .NEXT_PUBLIC_VNC_NETWORK_WVPC_CONTRACT_ADDRESS as Address,
  },
  [EToken.DVSK]: {
    [E_NETWORK_ID.BSC_MAINNET]: process.env.NEXT_PUBLIC_DVSK_ADDRESS as Address,
    [E_NETWORK_ID.BSC_TESTNET]: process.env.NEXT_PUBLIC_DVSK_ADDRESS as Address,
    [E_NETWORK_ID.VINACHAIN]: process.env
      .NEXT_PUBLIC_VNC_NETWORK_DVSK_ADDRESS as Address,
  },
  [EToken.NFT]: {
    [E_NETWORK_ID.BSC_MAINNET]: process.env.NEXT_PUBLIC_NFT_ADDRESS as Address,
    [E_NETWORK_ID.BSC_TESTNET]: process.env.NEXT_PUBLIC_NFT_ADDRESS as Address,
    [E_NETWORK_ID.VINACHAIN]: process.env
      .NEXT_PUBLIC_VNC_NETWORK_NFT_ADDRESS as Address,
  },
};

export const FUNCTION_NAME = {
  BALANCE_OF: "balanceOf",
  TRANSFER: "transfer",
};

export const MINIMUM_TX_CONFIRMATION = 6;
export const VNC_MINIMUM_TX_CONFIRMATION = 3;
