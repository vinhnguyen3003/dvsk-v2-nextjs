import { ACCESS_TOKEN } from "@/constants/auth";
import { isProduction } from "@/constants/commons";
import axios from "axios";
import { deleteCookie, getCookie } from "cookies-next";

const testConnector = (cookie?: string) => {
  const CreateRestConnector = axios.create({
    baseURL: process.env.NEXT_PUBLIC_STATIC_API_URL,
    timeout: 30000,
    withCredentials: false,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cookie ?? getCookie(ACCESS_TOKEN)}`,
    },
  });

  CreateRestConnector.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      const status = error.response?.status;
      const message = error.response?.data?.message;

      if (status === 401) {
        deleteCookie(ACCESS_TOKEN);
        window.location.reload();
      }
      if (!isProduction) console.log(error);

      return Promise.resolve({
        data: {
          success: false,
          error: { status, message },
        },
      });
    },
  );

  return CreateRestConnector;
};

export default testConnector;
