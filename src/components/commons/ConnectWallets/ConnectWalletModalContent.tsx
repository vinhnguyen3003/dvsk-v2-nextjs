import { connect } from "@wagmi/core";
import { LoaderCircle } from "lucide-react";
import { injected, walletConnect } from "wagmi/connectors";

import { Button } from "@/components/ui/Button";
import { isProduction } from "@/constants/commons";
import {
  PROVIDER_NOT_FOUND,
  USER_REJECTED_THE_REQUEST,
} from "@/constants/errMsg";
import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { cn } from "@/utils";
import { config } from "@/wagmi/config";

const connector = walletConnect({
  projectId: process.env.NEXT_PUBLIC_WAllETCONNECT_PROJECT_ID || "",
});

const injectedConnector = injected();

const ConnectWalletModalContent = () => {
  const { setWalletConnectProps } = useBoundActions();
  const walletSelected = useAppSelector(
    (state) => state.walletConnect.walletSelected,
  );

  /* eslint-disable */
  const activateConnector = async (
    connector: any,
    walletSelected: E_CONNECTOR_DISPLAY_NAMES,
  ) => {
    try {
      setWalletConnectProps({ walletSelected });

      const result = await connect(config, { connector });

      if (result.accounts[0]) {
        setWalletConnectProps({
          isOpenModalConnectWallet: false,
        });
        toast({
          description: "Wallet connected successfully!",
          status: "success",
          duration: 2000,
        });
      }
      setWalletConnectProps({
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
      });
      /* eslint-disable */
    } catch (error: any) {
      setWalletConnectProps({
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
      });
      if (!isProduction) console.log(error);

      if (error.message.includes(USER_REJECTED_THE_REQUEST)) {
        toast({
          description: "You reject the request.",
          status: "error",
          duration: 3000,
        });
      } else if (
        error.message.includes(PROVIDER_NOT_FOUND) ||
        error.code === 4200
      ) {
        toast({
          description:
            "We can't connect to your wallet. Please make sure you have installed MetaMask or other supported wallets and try again.",
          status: "error",
          duration: 3000,
        });
      } else if (error instanceof Error) {
        if (error.message.includes("not installed")) {
          toast({
            description:
              "Sorry! You haven't installed a wallet yet. Please install one to continue.",
            status: "error",
          });
        }
      } else {
        toast({
          description: "Failed to connect wallet, please try again",
          status: "error",
        });
      }
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <Button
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
