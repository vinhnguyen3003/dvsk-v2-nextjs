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
import { useRouter } from "next/navigation";

const LandingPageConnectWalletBtn = () => {
  const router = useRouter();

  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  const handleLogin = () => {
    router.push("/login");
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
          className="bg-[#082C66] px-2 text-[#F4F4ED] xl:w-[270px]"
        >
          <Wallet size={20} />
          {address && formatTrxId(address, 6)}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#082C66] !bg-[#082C66] xl:w-[270px]">
        <Link
          href="/profile"
          className="flex cursor-pointer justify-center rounded-lg p-0 px-8 text-whiteBase transition-all hover:bg-[#99B8EA] hover:text-[#0D49AA]"
        >
          <DropdownMenuItem className="inline-block px-2 py-2 text-[16px] lg:text-xl">
            Hồ sơ cá nhân
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem
          onClick={handleOpenModalWalletTools}
          className="flex cursor-pointer justify-center rounded-lg px-8 py-2 text-[16px] text-whiteBase transition-all hover:bg-[#99B8EA] hover:text-[#0D49AA] lg:text-xl"
        >
          Ngắt kết nối ví
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <div className="flex gap-2">
      <Button
        onClick={handleOpenConnectWalletModal}
        size="auto"
        className="bg-[#082C66] text-[#F4F4ED]"
      >
        Liên kết ví
      </Button>

      <Button
        onClick={handleLogin}
        size="auto"
        className="bg-[#082C66] text-[#F4F4ED]"
      >
        Đăng nhập
      </Button>
    </div>
  );
};

export default LandingPageConnectWalletBtn;
