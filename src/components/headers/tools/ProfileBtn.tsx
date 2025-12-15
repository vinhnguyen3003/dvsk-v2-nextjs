"use client";
import { CircleUser, Lock, LogOut, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/store";
import useHandleLogOut from "@/hooks/useHandleLogout";
import { useBoundActions } from "@/hooks/useBoundActions";
import { HeaderDropdown } from "./HeaderDropdown";
import { useState } from "react";
import { formatEmail, formatTrxId } from "@/utils/format";
import { useAccount } from "wagmi";
import { cn } from "@/utils";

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

const buildMenuItems = (walletAddress?: string) => [
  ...getWalletMenuItems(walletAddress),
  ...getBaseMenuItems(),
];

const ProfileBtn = () => {
  const { address } = useAccount();

  const { setWalletConnectProps } = useBoundActions();
  const router = useRouter();

  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  const email = useAppSelector((state) => state.authentication.profile.email);
  const handleLogout = useHandleLogOut();

  const MENU_ITEMS = buildMenuItems(address);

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
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "px-4 py-2",
          "rounded-lg",
          "border-danger300 border border-solid",
          "bg-primary backdrop-blur-[8px]",
          "shadow-[inset_0_0_10px_0_var(--danger-300,_#DB6C73),_0_0_10px_0_rgba(107,_14,_1,_0.40)]",
          "cursor-pointer",
        )}
        onClick={() => router.push("/deposit")}
      >
        <p className="text-base font-bold text-white [text-shadow:0_0_5px_rgba(253,_203,_90,_0.70)] lg:text-xl">
          Nạp
        </p>
      </div>

      <HeaderDropdown
        email={email}
        title={email.length > 10 ? formatEmail(email, 3) : email}
        menuItems={MENU_ITEMS}
        onSelect={handleClick}
        open={openDropdownMenu}
        onOpenChange={setOpenDropdownMenu}
      />
    </div>
  );
};

export default ProfileBtn;
