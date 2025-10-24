import {
  GET_STATIC_SCAN_URL,
  GET_STATIC_VNC_SCAN_URL,
  isProduction,
} from "@/constants/commons";
import { BLOCKCHAIN_NETWORK } from "@/types/profile";

export const switchNetwork = async (chainId: number) => {
  const hexChainId = `0x${chainId.toString(16)}`;

  try {
    if (!window.ethereum) throw new Error("Wallet not found");

    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: hexChainId }],
    });
  } catch (err) {
    if (!isProduction) console.error("Failed to switch chain:", err);
  }
};

export const generateScanUrl = (network: string, txHash: string) => {
  if (!txHash || !network) return "";

  switch (network) {
    case BLOCKCHAIN_NETWORK.BSC:
      return `${GET_STATIC_SCAN_URL}/${txHash}`;

    case BLOCKCHAIN_NETWORK.VNC:
      return `${GET_STATIC_VNC_SCAN_URL}/tx/${txHash}`;
    default:
      return "";
  }
};
