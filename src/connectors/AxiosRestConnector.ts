import axios from "axios";
import Cookie from "js-cookie";

import {
  ACCESS_TOKEN,
  USER_SIGNATURE_KEY,
  USER_WALLET_KEY,
  X_USER_SIGNATURE_HEADER_KEY,
  X_USER_WALLET_HEADER_KEY,
} from "@/constants/auth";
import { removeAuthCookies } from "@/utils/auth";
import { getCookie } from "cookies-next";

const restConnector = (restConnectorParams?: {
  userWallet?: string;
  userSignature?: string;
  cookie?: string;
}) => {
  const { userWallet, userSignature, cookie } = restConnectorParams || {};

  const CreateRestConnector = axios.create({
    baseURL: process.env.NEXT_PUBLIC_STATIC_API_URL,
    timeout: 30000,
    withCredentials: false,
    headers: {
      "Content-Type": "application/json",
      [X_USER_WALLET_HEADER_KEY]: userWallet || Cookie.get(USER_WALLET_KEY),
      [X_USER_SIGNATURE_HEADER_KEY]:
        userSignature || Cookie.get(USER_SIGNATURE_KEY),
      Authorization: `Bearer ${cookie ?? getCookie(ACCESS_TOKEN)}`,
    },
  });

  CreateRestConnector.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response && error.response.status === 401) {
        removeAuthCookies();
        window.location.reload();
      }
      return Promise.reject(error);
    },
  );

  return CreateRestConnector;
};

export default restConnector;
