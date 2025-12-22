import React from "react";
import Image from "next/image";
import { Button, ButtonProps } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const StoreButton = ({
  loading,
  onClick,
  disabled,
  label,
  ...props
}: {
  loading: boolean;
  onClick: () => void;
  disabled: boolean;
  label: string;
  props?: ButtonProps;
}) => {
  return (
    <Button
      loading={loading}
      onClick={onClick}
      disabled={disabled}
      className="relative h-10 w-full rounded-lg border border-solid border-[#E5BA54] bg-[#6B0E01] px-6 font-bold text-whiteBase shadow-[0_0_10px_0_#FDCB5A66] hover:opacity-80 md:h-[48px] md:w-fit lg:px-12"
      {...props}
    >
      <div className="absolute h-full w-full overflow-hidden shadow-[0_0_10px_0_#FDCB5A]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/bg-button-receive-ruby.png`}
          alt="button-bg"
          fill
          className="object-cover"
        />
      </div>
      {label}
    </Button>
  );
};

export default StoreButton;
