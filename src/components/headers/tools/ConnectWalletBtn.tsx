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
        <Button variant="shadow" size="default" className="px-2">
          <Wallet size={20} />
          {address && formatTrxId(address, 6)}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full bg-[#FFFFFF80] px-4 shadow-[0_0_5px_0_#FDCB5AB2] lg:px-6">
        <DropdownMenuItem className="cursor-pointer text-[#6B0E01] transition-all hover:opacity-50 lg:text-xl">
          <Link href="/profile">Hồ sơ cá nhân</Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleOpenModalWalletTools}
          className="cursor-pointer text-[#6B0E01] transition-all hover:opacity-50 lg:text-xl"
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
