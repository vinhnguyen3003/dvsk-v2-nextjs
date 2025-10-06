"use client";
import { CircleUser, Wallet } from "lucide-react";
import { useState } from "react";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";

import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";
import LoginBtn from "./LoginBtn";
import { HeaderDropdown } from "./HeaderDropdown";
import { useRouter } from "next/navigation";

const ConnectWalletBtn = () => {
  const MENU_ITEMS = [
    {
      title: "Cập nhật thông tin",
      alias: "updateInfo",
    },
    {
      title: "Xem profile",
      alias: "viewProfile",
      prefixIcon: <CircleUser size={30} />,
    },
    {
      title: "Ngắt kết nối ví",
      alias: "disconnectWallet",
      prefixIcon: <Wallet size={30} />,
    },
  ];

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

  const handleSelect = (alias: string) => {
    switch (alias) {
      case "updateInfo":
        router.push("/login");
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
    <HeaderDropdown
      title={formatTrxId(address, 6)}
      menuItems={MENU_ITEMS}
      open={openDropdownMenu}
      onOpenChange={setOpenDropdownMenu}
      onSelect={handleSelect}
    />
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
