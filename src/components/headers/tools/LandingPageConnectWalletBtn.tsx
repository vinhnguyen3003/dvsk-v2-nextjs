"use client";
import { ChevronDown, Wallet } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/Tooltip";

const LandingPageConnectWalletBtn = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  const handleOpenModalWalletTools = () => {
    setOpenDropdownMenu(false);
    setWalletConnectProps({ isOpenModalWalletTools: true });
  };

  return address ? (
    <DropdownMenu open={openDropdownMenu} onOpenChange={setOpenDropdownMenu}>
      <DropdownMenuTrigger asChild>
        <Button
          size="default"
          className="bg-[#082C66] px-2 text-base font-bold text-whiteBase hover:opacity-80 md:text-lg lg:text-xl"
        >
          <Wallet size={20} />
          {address && formatTrxId(address, 5)}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#082C66] !bg-[#082C66]">
        <Link
          href="/profile"
          className="flex cursor-pointer justify-center rounded-lg p-0 px-4 text-whiteBase transition-all hover:bg-[#99B8EA] hover:text-[#0D49AA]"
        >
          <DropdownMenuItem className="inline-block px-2 py-2 text-[16px] lg:text-xl">
            Hồ sơ cá nhân
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem
          onClick={handleOpenModalWalletTools}
          className="flex cursor-pointer justify-center rounded-lg px-4 py-2 text-[16px] text-whiteBase transition-all hover:bg-[#99B8EA] hover:text-[#0D49AA] lg:text-xl"
        >
          Ngắt kết nối ví
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={handleOpenConnectWalletModal}
            variant="shadow"
            size="auto"
          >
            Liên kết ví
          </Button>
        </TooltipTrigger>
        <TooltipContent className="profile-text-color mt-2 w-[150px] items-center">
          <p className="text-base font-semibold text-[#082C66]">
            Liên kết ví để hiển thị hồ sơ cá nhân
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default LandingPageConnectWalletBtn;
