import React from "react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";

const FeatureUnclockBox = ({
  title = "Liên kết ví để mở khóa",
}: {
  title?: string;
}) => {
  const { setWalletConnectProps } = useBoundActions();

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  return (
    <div
      className="relative mx-auto flex h-[190px] w-[320px] flex-col items-center justify-center gap-6 overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat sm:h-[160px] sm:w-[500px]"
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/feature-unclock-box-bg.png)`,
      }}
    >
      <div className="absolute left-0 top-0 z-[1] h-full w-full bg-gradient-to-t from-[#6B0E0133] to-[#C35242]" />
      <div className="relative z-[2] max-w-[230px] text-center text-xl font-bold text-whiteBase sm:max-w-none">
        {title}
      </div>
      <Button
        variant="outline"
        size="auto"
        className="relative z-[2] mx-auto h-12 w-fit min-w-[180px] bg-[#F6E8E0] p-4"
        onClick={handleOpenConnectWalletModal}
      >
        Liên kết ví
      </Button>
    </div>
  );
};

export default FeatureUnclockBox;
