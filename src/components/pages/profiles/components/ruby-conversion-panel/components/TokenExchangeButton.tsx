import { Button } from "@/components/ui/Button";
import React from "react";

const TokenExchangeButton = () => {
  return (
    <div className="flex w-full justify-center">
      <Button variant="primary" className="w-full lg:w-fit lg:px-8 lg:py-5">
        <p className="font-garamond text-lg font-bold text-[#F6DFA9] [text-shadow:0_0_5px_0_#FDCB5AB2] lg:text-xl">
          Trao đổi
        </p>
      </Button>
    </div>
  );
};

export default TokenExchangeButton;
