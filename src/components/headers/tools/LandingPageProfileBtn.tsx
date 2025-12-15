"use client";

import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import useHandleLogOut from "@/hooks/useHandleLogout";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useState } from "react";
import { formatEmail, formatTrxId } from "@/utils/format";
import { useAccount } from "wagmi";
import { LandingPageHeaderDropdown } from "./LandingPageHeaderDropdown";

const getBaseMenuItems = () => [
  {
    title: "Xem thông tin",
    alias: "viewProfile",
  },
  {
    title: "Đổi mật khẩu",
    alias: "changePassword",
  },
  {
    title: "Đăng xuất",
    alias: "logout",
  },
];

const buildMenuItems = () => [...getBaseMenuItems()];

const LandingPageProfileBtn = () => {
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
    <LandingPageHeaderDropdown
      title={email.length > 10 ? formatEmail(email, 3) : email}
      menuItems={MENU_ITEMS}
      onSelect={handleClick}
      open={openDropdownMenu}
      onOpenChange={setOpenDropdownMenu}
    />
  );
};

export default LandingPageProfileBtn;
