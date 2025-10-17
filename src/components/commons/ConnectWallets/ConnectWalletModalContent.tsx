"use client";

import { connect } from "@wagmi/core";
import Cookie from "js-cookie";
import { LoaderCircle } from "lucide-react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useState } from "react";
import {
  useAccount,
  useConnect,
  useReconnect,
  useSignMessage,
  useSwitchChain,
} from "wagmi";

import { getMyReferralInfo } from "@/apis/marketPlace.api";
import { linkWallet } from "@/apis/wallet.api";
import { Button } from "@/components/ui/Button";
import {
  ACCESS_TOKEN,
  USER_SIGNATURE_KEY,
  USER_WALLET_KEY,
} from "@/constants/auth";
import { isProduction } from "@/constants/commons";
import { WEB3_ERROR_PATTERN } from "@/constants/message";
import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useDisconnectWallet } from "@/hooks/useDisconnectWallet";
import { useFetchProfile } from "@/hooks/useFetchProfile";
import { toast } from "@/hooks/useToast";
import { cn } from "@/utils";
import { genConnectionRequestSign } from "@/utils/signature";
import { switchNetwork } from "@/utils/web3";
import { config } from "@/wagmi/config";

const ConnectWalletModalContent = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { setWalletConnectProps } = useBoundActions();
  const { address, connector, isConnected } = useAccount();
  const [isReconnected, setIsReconnected] = useState(false);
  const { reconnect } = useReconnect();

  console.log("Connected:", isConnected);
  console.log("Connector:", connector);

  console.log("address 36: ", address);
  const { connectors } = useConnect();
  const { signMessageAsync } = useSignMessage();
  const handleDisconnect = useDisconnectWallet();
  const [signLoading, setSignLoading] = useState(false);
  const walletSelected = useAppSelector(
    (state) => state.walletConnect.walletSelected,
  );
  const isShowSignAndConnect = useAppSelector(
    (state) => state.walletConnect.isShowSignAndConnect,
  );
  const [injectedConnector, walletConnectConnector] = connectors;
  const { switchChainAsync } = useSwitchChain();
  const currentChainId = useAppSelector(
    (state) => state.walletConnect.selectedChainId,
  );

  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);
  const profile = useAppSelector((state) => state.authentication.profile);
  const { handleFetchProfile } = useFetchProfile();

  useEffect(() => {
    const fetchReconnect = async () => {
      try {
        await reconnect();
      } catch (err) {
        console.log("Reconnect error:", err);
      } finally {
        setIsReconnected(true);
      }
    };
    fetchReconnect();
  }, []);

  const handleConnectFail = () => {
    toast({
      description: "Kết nối ví thất bại, vui lòng thử lại.",
      status: "error",
    });
    handleDisconnect();
  };

  const handleLoginSuccess = (
    data: { access_token?: string },
    address: string,
    signature: string,
  ) => {
    if (data.access_token) {
      Cookie.set(ACCESS_TOKEN, data.access_token);
    }

    setWalletConnectProps({
      isConnecting: false,
      isOpenModalConnectWallet: false,
      isOpenModalWalletTools: false,
      isShowSignAndConnect: false,
      userSignature: signature,
      userWallet: address,
    });
    toast({
      description: "Kết nối ví thành công!",
      status: "success",
      duration: 2000,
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
      handleLoginSuccess(data.data, address, signature);
      return;
    }

    handleConnectFail();
  };

  const handleLinkWalletForLoggedInUser = async (walletAddress: string) => {
    try {
      const res = await linkWallet(walletAddress);
      if (res.success) {
        return;
      }
      toast({
        description: res.message || "Liên kết ví thất bại.",
        status: "error",
      });
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        description: "Liên kết ví thất bại, vui lòng thử lại.",
        status: "error",
      });
    }
  };

  const handleSignConnectionMessage = async () => {
    setSignLoading(true);
    try {
      await switchChainAsync({ chainId: currentChainId });

      console.log("address 128: ", address);
      const signature = await signMessageAsync({
        message: genConnectionRequestSign(address || ""),
        connector,
      });

      console.log("signature: ", signature);
      if (!signature) {
        console.log("không có signature");
        handleConnectFail();
        return;
      }
      Cookie.set(USER_WALLET_KEY, address || "", {
        expires: 365,
      });
      Cookie.set(USER_SIGNATURE_KEY, signature, {
        expires: 365,
      });

      setWalletConnectProps({
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
        isConnecting: false,
      });

      if (isLoggedIn && !profile.userId && profile.email) {
        await handleLinkWalletForLoggedInUser(address || "");
        await handleFetchProfile();
      }
      await handleGetMyReferralInfo(address || "", signature);
    } catch (error) {
      if (!isProduction) console.log(error);

      console.log("error 158: ", error);
      handleConnectFail();
    } finally {
      setSignLoading(false);
    }
  };

  const activateConnector = async (
    walletSelected: E_CONNECTOR_DISPLAY_NAMES,
  ) => {
    try {
      setWalletConnectProps({ walletSelected, isConnecting: true });

      const selectedConnector =
        walletSelected === E_CONNECTOR_DISPLAY_NAMES.INJECTED
          ? injectedConnector
          : walletConnectConnector;

      console.log("selectedConnector: ", selectedConnector);
      if (!selectedConnector) {
        console.log("selectedConnector fail: ", selectedConnector);
        handleConnectFail();
        return;
      }

      await switchNetwork(currentChainId);
      await connect(config, {
        connector: selectedConnector,
        chainId: currentChainId,
      });
      setWalletConnectProps({
        isOpenModalWalletTools: false,
        isShowSignAndConnect: true,
        isOpenModalConnectWallet: true,
        isConnecting: false,
      });

      /* eslint-disable */
    } catch (error: any) {
      console.log("error: ", error);
      handleDisconnect();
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
      {isReconnected && isShowSignAndConnect ? (
        <Button
          disabled={signLoading}
          className="h-12 justify-between gap-2 rounded-[4px] border border-solid border-[#D39400] bg-transparent text-center"
          onClick={handleSignConnectionMessage}
        >
          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {signLoading && (
                <LoaderCircle className="mx-1 animate-spin" size={20} />
              )}
              <p className="text-2xl">Ký và kết nối</p>
            </div>
            <i className="icon-inject-connect text-2xl" />
          </div>
        </Button>
      ) : (
        <>
          <Button
            disabled={walletSelected !== E_CONNECTOR_DISPLAY_NAMES.UNKNOWN}
            className={cn(
              walletSelected === E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT
                ? "cursor-not-allowed text-[#a3aeb3]"
                : "",
              "h-12 justify-between gap-2 rounded-[4px] border border-solid border-[#D39400] bg-transparent text-center",
            )}
            onClick={() =>
              activateConnector(E_CONNECTOR_DISPLAY_NAMES.INJECTED)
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
              activateConnector(E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT)
            }
          >
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {walletSelected ===
                  E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT && (
                  <LoaderCircle className="mx-1 animate-spin" size={20} />
                )}
                <p className="text-2xl">
                  {E_CONNECTOR_DISPLAY_NAMES.WALLET_CONNECT}
                </p>
              </div>
              <i className="icon-wallet-connect text-2xl" />
            </div>
          </Button>
        </>
      )}
    </div>
  );
};

export default ConnectWalletModalContent;
