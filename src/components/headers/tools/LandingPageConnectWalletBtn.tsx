"use client";
import { CircleUser, Wallet } from "lucide-react";
import { useState } from "react";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";

import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";
import { useRouter } from "next/navigation";
import { LandingPageHeaderDropdown } from "./LandingPageHeaderDropdown";

const MENU_ITEMS = [
  {
    title: "Cập nhật thông tin",
    alias: "updateInfo",
  },
  {
    title: "Xem thông tin",
    alias: "viewProfile",
    prefixIcon: <CircleUser size={30} />,
  },
  {
    title: "Ngắt kết nối ví",
    alias: "disconnectWallet",
    prefixIcon: <Wallet size={30} />,
  },
];

const LandingPageConnectWalletBtn = () => {
  const router = useRouter();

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

  const handleLogin = () => {
    router.push("/login");
  };

  const handleSelect = (alias: string) => {
    switch (alias) {
      case "updateInfo":
        router.push("/update-account");
        break;
      case "viewProfile":
        router.push("/profile");
        break;
      case "disconnectWallet":
        handleOpenModalWalletTools();
        break;
      default:
        break;
    }
  };

  return address ? (
    <LandingPageHeaderDropdown
      title={formatTrxId(address, 6)}
      menuItems={MENU_ITEMS}
      open={openDropdownMenu}
      onOpenChange={setOpenDropdownMenu}
      onSelect={handleSelect}
    />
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
        className="border-none bg-[#082C66] text-[#F4F4ED] !shadow-none"
      >
        Đăng nhập
      </Button>
    </div>
  );
};

export default LandingPageConnectWalletBtn;
