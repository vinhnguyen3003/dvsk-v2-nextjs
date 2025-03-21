import { connect } from "@wagmi/core";
import { LoaderCircle } from "lucide-react";
import Cookie from "js-cookie";
import { useDisconnect } from "wagmi";
import { injected, walletConnect } from "wagmi/connectors";
import { signMessage } from "@wagmi/core";
import { useReCaptcha } from "next-recaptcha-v3";

import { Button } from "@/components/ui/Button";
import { isProduction } from "@/constants/commons";
import { WEB3_ERROR_PATTERN } from "@/constants/message";
import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { cn } from "@/utils";
import { config } from "@/wagmi/config";
import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { genConnectionRequestSign } from "@/utils/signature";
import { getMyReferralInfo } from "@/apis/marketPlace.api";

const connector = walletConnect({
  projectId: process.env.NEXT_PUBLIC_WAllETCONNECT_PROJECT_ID || "",
});

const injectedConnector = injected();

const ConnectWalletModalContent = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { setWalletConnectProps } = useBoundActions();
  const walletSelected = useAppSelector(
    (state) => state.walletConnect.walletSelected,
  );
  const { disconnect } = useDisconnect();

  const handleConnectFail = () => {
    toast({
      description: "Kết nối ví thất bại, vui lòng thử lại.",
      status: "error",
    });
    disconnect();
    setWalletConnectProps({
      userSignature: "",
      userWallet: "",
    });
  };

  const handleGetMyReferralInfo = async (
    address: string,
    signature: string,
  ) => {
    if (!loaded) return;

    const token = await executeRecaptcha("get_my_referral_info");
    const data = await getMyReferralInfo(address, token, signature);

    if (data.success) {
      Cookie.set(USER_WALLET_KEY, address, {
        expires: 365,
      });
      Cookie.set(USER_SIGNATURE_KEY, signature, {
        expires: 365,
      });

      setWalletConnectProps({
        isOpenModalConnectWallet: false,
        isOpenModalWalletTools: false,
        userSignature: signature,
        userWallet: address,
      });
      toast({
        description: "Kết nối ví thành công!",
        status: "success",
        duration: 2000,
      });
      return;
    }

    handleConnectFail();
  };

  const handleSignConnectionMessage = async (address: string) => {
    const signature = await signMessage(config, {
      account: address as `0x${string}`,
      message: genConnectionRequestSign(address),
    });
    if (!signature) {
      handleConnectFail();
      return;
    }

    await handleGetMyReferralInfo(address, signature);
  };

  /* eslint-disable */
  const activateConnector = async (
    connector: any,
    walletSelected: E_CONNECTOR_DISPLAY_NAMES,
  ) => {
    try {
      setWalletConnectProps({ walletSelected });

      const result = await connect(config, { connector });

      if (result.accounts[0]) {
        await handleSignConnectionMessage(result.accounts[0]);
      }
      setWalletConnectProps({
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
      });
      /* eslint-disable */
    } catch (error: any) {
      setWalletConnectProps({
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
        userSignature: "",
        userWallet: "",
      });
      disconnect();
      if (!isProduction) console.log(error);

      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else if (
        error.message.includes(WEB3_ERROR_PATTERN.PROVIDER_NOT_FOUND) ||
        error.code === 4200
      ) {
        toast({
          description:
            "Chúng tôi không thể kết nối với ví của bạn. Vui lòng đảm bảo bạn đã cài đặt MetaMask hoặc các ví được hỗ trợ khác và thử lại.",
          status: "error",
          duration: 3000,
        });
      } else if (error instanceof Error) {
        if (error.message.includes(WEB3_ERROR_PATTERN.NOT_INSTALL)) {
          toast({
            description:
              "Xin lỗi! Bạn chưa cài đặt ví. Vui lòng cài đặt ví để tiếp tục.",
            status: "error",
          });
        }
      } else {
        toast({
          description: "Kết nối ví thất bại, vui lòng thử lại.",
          status: "error",
        });
      }
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <Button
        disabled={walletSelected !== E_CONNECTOR_DISPLAY_NAMES.UNKNOWN}
        className={cn(
          walletSelected === E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT
            ? "cursor-not-allowed text-[#a3aeb3]"
            : "",
          "h-12 justify-between gap-2 rounded-[4px] border border-solid border-[#D39400] bg-transparent text-center",
        )}
        onClick={() =>
          activateConnector(
            injectedConnector,
            E_CONNECTOR_DISPLAY_NAMES.INJECTED,
          )
        }
      >
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {walletSelected === E_CONNECTOR_DISPLAY_NAMES.INJECTED && (
              <LoaderCircle className="mx-1 animate-spin" size={20} />
            )}
            <p className="text-2xl">{E_CONNECTOR_DISPLAY_NAMES.INJECTED}</p>
          </div>
          <i className="icon-inject-connect text-2xl" />
        </div>
      </Button>

      <Button
        disabled={walletSelected !== E_CONNECTOR_DISPLAY_NAMES.UNKNOWN}
        className={cn(
          walletSelected === E_CONNECTOR_DISPLAY_NAMES.INJECTED
            ? "cursor-not-allowed text-[#a3aeb3]"
            : "",
          "h-12 justify-between gap-2 rounded-[4px] border border-solid border-[#D39400] bg-transparent text-center",
        )}
        onClick={() =>
          activateConnector(connector, E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT)
        }
      >
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {walletSelected === E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT && (
              <LoaderCircle className="mx-1 animate-spin" size={20} />
            )}
            <p className="text-2xl">
              {E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT}
            </p>
          </div>
          <i className="icon-wallet-connect text-2xl" />
        </div>
      </Button>
    </div>
  );
};

export default ConnectWalletModalContent;
