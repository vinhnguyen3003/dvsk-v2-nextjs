"use client";
import { CircleUser, Lock, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import useHandleLogOut from "@/hooks/useHandleLogout";
import { useBoundActions } from "@/hooks/useBoundActions";
import { HeaderDropdown } from "./HeaderDropdown";
import { useState } from "react";
import { formatTrxId } from "@/utils/format";
import { useAccount } from "wagmi";

const getBaseMenuItems = () => [
  {
    title: "Xem thông tin",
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

const buildMenuItems = () => [...getBaseMenuItems()];

const ProfileBtn = () => {
  const { address } = useAccount();

  const { setWalletConnectProps } = useBoundActions();
  const router = useRouter();

  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  const email = useAppSelector((state) => state.authentication.profile.email);
  const handleLogout = useHandleLogOut();

  const MENU_ITEMS = buildMenuItems();

  const handleClick = (alias: string) => {
    switch (alias) {
      case "linkWallet":
        if (address) break;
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
      title={email.length > 20 ? formatTrxId(email, 10) : email}
      menuItems={MENU_ITEMS}
      onSelect={handleClick}
      open={openDropdownMenu}
      onOpenChange={setOpenDropdownMenu}
    />
  );
};

export default ProfileBtn;
