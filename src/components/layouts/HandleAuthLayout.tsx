"use client";

import { useEffect } from "react";

import { useFetchProfile } from "@/hooks/useFetchProfile";

const HandleAuthLayout = () => {
  const { handleFetchProfile } = useFetchProfile();

  useEffect(() => {
    handleFetchProfile();
  }, []);

  return null;
};

export default HandleAuthLayout;
