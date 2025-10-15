import Cookie from "js-cookie";
import {
  // ACCESS_TOKEN,
  USER_SIGNATURE_KEY,
  USER_WALLET_KEY,
} from "@/constants/auth";

export const checkIsValidAuth = () => {
  // const accessToken = Cookie?.get(ACCESS_TOKEN);
  // if (accessToken) return true;

  const userWallet = Cookie?.get(USER_WALLET_KEY);
  const userSignature = Cookie?.get(USER_SIGNATURE_KEY);
  return userWallet && userSignature;
};

export const removeAuthCookies = () => {
  Cookie?.remove(USER_SIGNATURE_KEY);
  Cookie?.remove(USER_WALLET_KEY);
  // Cookie?.remove(ACCESS_TOKEN);
};
