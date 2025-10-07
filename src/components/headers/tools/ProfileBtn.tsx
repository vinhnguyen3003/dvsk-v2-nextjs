"use client";
import { CircleUser, Lock, LogOut, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import useHandleLogOut from "@/hooks/useHandleLogout";
import { useBoundActions } from "@/hooks/useBoundActions";
import { HeaderDropdown } from "./HeaderDropdown";
import { useState } from "react";
import { formatTrxId } from "@/utils/format";

const getWalletMenuItems = (walletAddress?: string) => {
  const items = [
    {
      title: walletAddress ? formatTrxId(walletAddress, 6) : "Liên kết ví",
      alias: "linkWallet",
      prefixIcon: <Wallet size={30} />,
    },
  ];

  if (walletAddress) {
    items.push({
      title: "Ngắt kết nối ví",
      alias: "disconnectWallet",
      prefixIcon: <Wallet size={30} />,
    });
  }

  return items;
};

const getBaseMenuItems = () => [
  {
    title: "Xem profile",
    alias: "viewProfile",
    prefixIcon: <CircleUser size={30} />,
  },
  {
    title: "Đổi mật khẩu",
    alias: "changePassword",
    prefixIcon: <Lock size={30} />,
  },
  {
    title: "Đăng xuất",
    alias: "logout",
    prefixIcon: <LogOut size={30} />,
  },
];

const buildMenuItems = (walletAddress?: string) => [
  ...getWalletMenuItems(walletAddress),
  ...getBaseMenuItems(),
];

const ProfileBtn = () => {
  const { setWalletConnectProps } = useBoundActions();
  const router = useRouter();

  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  // const { address } = useAccount();
  const walletAddress = useAppSelector(
    (state) => state.authentication.profile.userId,
  );
  const email = useAppSelector((state) => state.authentication.profile.email);
  const handleLogout = useHandleLogOut();

  const MENU_ITEMS = buildMenuItems(walletAddress);

  const handleClick = (alias: string) => {
    switch (alias) {
      case "linkWallet":
        if (walletAddress) break;
        setWalletConnectProps({ isOpenModalConnectWallet: true });
        setOpenDropdownMenu(false);
        break;
      case "disconnectWallet":
        setOpenDropdownMenu(false);
        setWalletConnectProps({ isOpenModalWalletTools: true });
        break;
      case "viewProfile":
        router.push("/profile");
        break;
      case "changePassword":
        router.push("/change-password");
        break;
      case "logout":
        handleLogout();
        break;
      default:
        break;
    }
  };

  return (
    <HeaderDropdown
      title={email}
      menuItems={MENU_ITEMS}
      onSelect={handleClick}
      open={openDropdownMenu}
      onOpenChange={setOpenDropdownMenu}
    />
  );
};

export default ProfileBtn;
