"use client";

import { useState } from "react";
import { useBoundActions } from "./useBoundActions";
import { getProfile } from "@/apis/authentication.api";
import { isProduction } from "@/constants/commons";
import { useReCaptcha } from "next-recaptcha-v3";

export const useFetchProfile = () => {
  const { setAuthenticationProps, setProfile } = useBoundActions();
  const [isLoading, setIsLoading] = useState(false);

  const { executeRecaptcha } = useReCaptcha();

  const handleFetchProfile = async () => {
    setIsLoading(true);

    try {
      const token = await executeRecaptcha("profile");

      const res = await getProfile(token);

      if (res?.success) {
        setAuthenticationProps({ isLoggedIn: true });
        setProfile({
          ...res.data,
        });
        return;
      }

      setAuthenticationProps({ isLoggedIn: false });
    } catch (error) {
      if (!isProduction) console.log(error);
      setAuthenticationProps({ isLoggedIn: false });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    handleFetchProfile,
    isLoading,
  };
};
