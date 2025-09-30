import { OptionsType } from "cookies-next/client";
import { isProduction } from "./commons";

export const ACCESS_TOKEN = "jwt";
export const VERIFICATION_TOKEN_KEY = "token";
export const COOKIE_EXPIRATION_TIME = 60 * 60 * 24 * 30; // 1 month
export const AUTH_COOKIE_SETTINGS: OptionsType = {
  path: "/",
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};
export const TEMP_ACCESS_TOKEN = "temp_jwt";
export const USER_WALLET_KEY = "user_wallet";
export const USER_SIGNATURE_KEY = "user_signature";
export const X_USER_WALLET_HEADER_KEY = "X-User-Wallet";
export const X_USER_SIGNATURE_HEADER_KEY = "X-Trace-Signature";
