import React from "react";
import { Button } from "@/components/ui/Button";

const ExchangeBtn = () => {
  return (
    <div className="flex justify-center md:mt-2">
      <Button
        variant="primary"
        size="auto"
        className="w-full min-w-40 md:w-fit"
      >
        Trao đổi
      </Button>
    </div>
  );
};

export default ExchangeBtn;
