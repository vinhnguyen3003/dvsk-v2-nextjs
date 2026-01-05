"use client";

import { useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useBoundActions } from "./useBoundActions";
import { getProfile } from "@/apis/authentication.api";
import { isProduction } from "@/constants/commons";

export const useFetchProfile = () => {
  const { loaded } = useReCaptcha();
  const { setAuthenticationProps, setProfile } = useBoundActions();
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchProfile = async () => {
    if (!loaded) return;

    setIsLoading(true);

    try {
      setAuthenticationProps({ isFetchingAuthInfo: true });

      const res = await getProfile();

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
      setAuthenticationProps({ isFetchingAuthInfo: false });
    }
  };

  return {
    handleFetchProfile,
    isLoading,
  };
};
