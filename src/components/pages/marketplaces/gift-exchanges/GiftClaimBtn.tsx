import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const GiftClaimBtn = () => {
  return (
    <Link
      href="/giftbox"
      className="mx-auto inline-block w-full md:w-fit md:min-w-[180px]"
    >
      <Button variant="outline" size="auto" className="w-full">
        Đổi quà
      </Button>
    </Link>
  );
};

export default GiftClaimBtn;
