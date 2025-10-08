"use client";

import {
  signMessage,
  waitForTransactionReceipt,
  writeContract,
} from "@wagmi/core";
import { Loader2 } from "lucide-react";
import { useReCaptcha } from "next-recaptcha-v3";
import { Address, parseUnits } from "viem";
import { useAccount, useSwitchChain } from "wagmi";

import { depositRuby } from "@/apis/swapRuby.api";
import { Button } from "@/components/ui/Button";
import { isProduction } from "@/constants/commons";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import {
  CONTRACT_ADDRESS,
  FUNCTION_NAME,
  MINIMUM_TX_CONFIRMATION,
} from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { EToken } from "@/types/web3";
import { generateUUID } from "@/utils";
import { genDepositCryptoSign } from "@/utils/signature";
import abiUsdtToken from "@/wagmi/abis/token.json";
import { config } from "@/wagmi/config";
import { SYSTEM_CONFIG } from "@/types/profile";

const TokenExchangeButton = () => {
  const { address } = useAccount();
  const { switchChainAsync } = useSwitchChain();
  const { executeRecaptcha, loaded } = useReCaptcha();
  // Redux
  const { setProfileProps, updateSwapToRuby, setWalletConnectProps } =
    useBoundActions();
  const wvpcValue = useAppSelector((state) => state.profile.swapToRuby.vpc);
  const currentChainId = useAppSelector(
    (state) => state.walletConnect.selectedChainId,
  );
  const swapRubyLoading = useAppSelector(
    (state) => state.profile.swapRubyLoading,
  );
  const disableSwapRuby = useAppSelector(
    (state) => state.profile.wvpcToRubyRate === 0,
  );
  const disableDeposit = useAppSelector(
    (state) =>
      state.profile.systemConfig.find(
        (config) => config.name === SYSTEM_CONFIG.DEPOSIT,
      )?.metadata?.depositEnabled === false,
  );

  const handleDepositRuby = async () => {
    if (!loaded) return;
    if (!address) {
      setWalletConnectProps({ isOpenModalConnectWallet: true });
      return;
    }
    if (wvpcValue <= 0) {
      toast({
        status: "error",
        description: "Vui lòng nhập số lượng WVPC",
      });
      return;
    }

    if (swapRubyLoading || disableSwapRuby) return;

    try {
      setProfileProps({ swapRubyLoading: true });
      toast({
        description: "Đang tiến hành thanh toán, vui lòng chờ",
        isHideCloseToast: true,
        status: "info",
        duration: 100000,
      });
      await switchChainAsync({ chainId: currentChainId });
      const hash = await writeContract(config, {
        abi: abiUsdtToken,
        address: CONTRACT_ADDRESS[EToken.WVPC][currentChainId] as Address,
        functionName: FUNCTION_NAME.TRANSFER,
        chainId: currentChainId,
        args: [
          CONTRACT_ADDRESS.DVSK[currentChainId],
          parseUnits(String(wvpcValue), 18),
        ],
      });

      const transactionReceipt = await waitForTransactionReceipt(config, {
        hash,
        confirmations: MINIMUM_TX_CONFIRMATION,
      });

      if (transactionReceipt) {
        const signature = await signMessage(config, {
          account: address,
          message: genDepositCryptoSign({
            txHash: transactionReceipt.transactionHash,
            userAddress: address,
          }),
        });
        const captchaToken = await executeRecaptcha("deposit_ruby");

        const data = await depositRuby({
          userAddress: address,
          txHash: transactionReceipt.transactionHash,
          signature,
          captchaToken,
        });
        if (data?.success) {
          toast({
            status: "success",
            description: "Bạn đã quy đổi thành công",
          });
          setProfileProps({ triggerFetchUserBalance: generateUUID() });
          updateSwapToRuby({ vpc: 0, ruby: 0 });
        } else {
          toast({
            status: "error",
            description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          });
        }
      }
      /* eslint-disable */
    } catch (error: any) {
      if (!isProduction) console.error(error);
      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    }
    setProfileProps({ swapRubyLoading: false });
  };

  return (
    <div className="flex w-full justify-center">
      {disableDeposit ? (
        <p className="text-lg font-semibold text-redBase md:text-2xl">
          Tính năng đang bị vô hiệu hoá tạm thời
        </p>
      ) : (
        <Button
          variant="primary"
          className="w-full lg:w-fit lg:px-8 lg:py-5"
          onClick={handleDepositRuby}
          disabled={swapRubyLoading || disableSwapRuby}
        >
          <p className="font-garamond text-lg font-bold text-[#F6DFA9] [text-shadow:0_0_5px_0_#FDCB5AB2] lg:text-xl">
            {swapRubyLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Trao đổi"
            )}
          </p>
        </Button>
      )}
    </div>
  );
};

export default TokenExchangeButton;
