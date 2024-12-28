import React from "react";
import { Button } from "@/components/ui/Button";

const AddNftBtn = () => {
  return (
    <div className="absolute bottom-[2%] left-0 z-10 flex w-full justify-center xl:bottom-[4%]">
      <Button variant="primary" size="auto">
        Thêm NFT
      </Button>
    </div>
  );
};

export default AddNftBtn;
