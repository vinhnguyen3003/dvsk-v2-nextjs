import Cookie from "js-cookie";
import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";

export const decrypt = async (cookie: string | undefined) => {
  if (!cookie) {
    return null;
  }
  return JSON.parse(
    Buffer.from(cookie.split(".")[1], "base64").toString("ascii"),
  );
};

export const checkTokenExpired = (token: { exp: number }) => {
  if (!token) {
    return true;
  }
  const currentTime = new Date().getTime() / 1000;
  return currentTime > token.exp;
};

export const checkIsValidAuth = () => {
  const userWallet = Cookie?.get(USER_WALLET_KEY);
  const userSignature = Cookie?.get(USER_SIGNATURE_KEY);
  return userWallet && userSignature;
};

export const removeAuthCookies = () => {
  Cookie?.remove(USER_SIGNATURE_KEY);
  Cookie?.remove(USER_WALLET_KEY);
};
