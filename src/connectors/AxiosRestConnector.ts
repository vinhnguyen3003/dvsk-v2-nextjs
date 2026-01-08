import axios from "axios";
import Cookie from "js-cookie";

import { ACCESS_TOKEN } from "@/constants/auth";

const restConnector = () => {
  const CreateRestConnector = axios.create({
    baseURL: process.env.NEXT_PUBLIC_STATIC_API_URL,
    timeout: 30000,
    withCredentials: false,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Cookie.get(ACCESS_TOKEN)}`,
    },
  });

  CreateRestConnector.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.response && error.response.status === 401) {
        window.location.reload();
      }
      return Promise.reject(error);
    },
  );

  return CreateRestConnector;
};

export default restConnector;
