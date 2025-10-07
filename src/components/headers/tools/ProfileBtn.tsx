"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { useRouter } from "next/navigation";
import { MENU_ITEMS } from "@/constants/profileMenu";
import { useAppSelector } from "@/hooks/store";
import useHandleLogOut from "@/hooks/useHandleLogout";
import { useBoundActions } from "@/hooks/useBoundActions";

const ProfileBtn = () => {
  const { setWalletConnectProps } = useBoundActions();
  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);
  const router = useRouter();

  const email = useAppSelector((state) => state.authentication.profile.email);
  const handleLogout = useHandleLogOut();

  const handleClick = (alias: string) => {
    switch (alias) {
      case "linkWallet":
        setWalletConnectProps({ isOpenModalConnectWallet: true });
        break;
      case "viewProfile":
        router.push("#");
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
    <DropdownMenu open={openDropdownMenu} onOpenChange={setOpenDropdownMenu}>
      <DropdownMenuTrigger asChild>
        <Button variant="shadow" size="default" className="px-2 xl:w-[270px]">
          <p className="text-xl font-bold">{email}</p>

          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#E5BA54] !bg-[#2B0600] shadow-[0_0_10px_0_#FDCB5A66] xl:w-[270px]">
        {MENU_ITEMS.map((item) => (
          <DropdownMenuItem key={item.alias}>
            <Button
              variant="shadow"
              size="auto"
              className="w-full"
              onClick={() => handleClick(item.alias)}
            >
              {item.title}
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileBtn;
