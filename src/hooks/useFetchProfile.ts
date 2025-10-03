"use client";

import { useState } from "react";
import { useBoundActions } from "./useBoundActions";
import { getProfile } from "@/apis/authentication.api";

export const useFetchProfile = () => {
  const { setAuthenticationProps, setProfile } = useBoundActions();
  const [isLoading, setIsLoading] = useState(false);

  const handleFetchProfile = async () => {
    setIsLoading(true);

    try {
      const res = await getProfile();

      if (res?.success) {
        setAuthenticationProps({ isLoggedIn: true });
        setProfile({
          ...res.data,
        });
      } else {
        setAuthenticationProps({ isLoggedIn: false });
      }
    } catch (error) {
      console.log(error);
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
