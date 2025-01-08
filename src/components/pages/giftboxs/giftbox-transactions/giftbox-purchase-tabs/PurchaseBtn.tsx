"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";

const PurchaseBtn = () => {
  const selectedGiftbox = useAppSelector(
    (state) => state.giftbox.selectedGiftbox,
  );

  return (
    <Button
      disabled={!selectedGiftbox}
      variant="primary"
      size="auto"
      className="mx-auto w-fit min-w-[180px]"
    >
      Mua
    </Button>
  );
};

export default PurchaseBtn;
