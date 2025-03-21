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

const ConnectWalletBtn = () => {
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
          variant="shadow"
          size="default"
          className="w-[185px] px-2 md:w-[350px]"
        >
          <Wallet size={20} />
          {address && formatTrxId(address, 6)}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#E5BA54] !bg-[#2B0600] shadow-[0_0_10px_0_#FDCB5A66] md:w-[350px]">
        <DropdownMenuItem className="flex cursor-pointer justify-center p-0 px-8 text-[16px] text-whiteBase transition-all hover:bg-white/50 hover:text-[#6B0E01] lg:text-xl">
          <Link href="/profile" className="inline-block px-2 py-4">
            Hồ sơ cá nhân
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleOpenModalWalletTools}
          className="flex cursor-pointer justify-center px-8 py-4 text-[16px] text-whiteBase transition-all hover:bg-white/50 hover:text-[#6B0E01] lg:text-xl"
        >
          Ngắt kết nối ví
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <Button onClick={handleOpenConnectWalletModal} variant="shadow" size="auto">
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
