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
import LoginBtn from "./LoginBtn";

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
        <Button variant="shadow" size="default" className="px-2 xl:w-[270px]">
          <Wallet size={20} />
          {address && formatTrxId(address, 6)}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#E5BA54] !bg-[#2B0600] shadow-[0_0_10px_0_#FDCB5A66] xl:w-[270px]">
        <Link
          href="/profile"
          className="flex cursor-pointer justify-center p-0 px-8 text-whiteBase transition-all hover:bg-white/50 hover:text-[#6B0E01]"
        >
          <DropdownMenuItem className="inline-block px-2 py-2 text-[16px] lg:text-xl">
            Hồ sơ cá nhân
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem
          onClick={handleOpenModalWalletTools}
          className="flex cursor-pointer justify-center px-8 py-2 text-[16px] text-whiteBase transition-all hover:bg-white/50 hover:text-[#6B0E01] lg:text-xl"
        >
          Ngắt kết nối ví
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <>
      <Button
        onClick={handleOpenConnectWalletModal}
        variant="shadow"
        size="auto"
      >
        Liên kết ví
      </Button>
      <LoginBtn />
    </>
  );
};

export default ConnectWalletBtn;
