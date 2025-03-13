import axios from "axios";
import Cookie from "js-cookie";

import {
  ACCESS_TOKEN,
  TEMP_ACCESS_TOKEN,
  USER_SIGNATURE_KEY,
  USER_WALLET_KEY,
  X_USER_SIGNATURE_HEADER_KEY,
  X_USER_WALLET_HEADER_KEY,
} from "@/constants/auth";
import { removeAuthCookies } from "@/utils/auth";

const restConnector = (cookie?: string) => {
  const CreateRestConnector = axios.create({
    baseURL: process.env.NEXT_PUBLIC_STATIC_API_URL,
    timeout: 30000,
    withCredentials: false,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cookie ? cookie : Cookie.get(ACCESS_TOKEN)}`,
      [X_USER_WALLET_HEADER_KEY]: Cookie.get(USER_WALLET_KEY),
      [X_USER_SIGNATURE_HEADER_KEY]: Cookie.get(USER_SIGNATURE_KEY),
    },
  });

  CreateRestConnector.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response && error.response.status === 401) {
        Cookie.remove(ACCESS_TOKEN);
        Cookie.remove(TEMP_ACCESS_TOKEN);
        removeAuthCookies();
        window.location.reload();
      }
      return Promise.reject(error);
    },
  );

  return CreateRestConnector;
};

export default restConnector;
