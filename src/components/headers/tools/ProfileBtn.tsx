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

const ProfileBtn = () => {
  const [openDropdownMenu, setOpenDropdownMenu] = useState(false);

  return (
    <DropdownMenu open={openDropdownMenu} onOpenChange={setOpenDropdownMenu}>
      <DropdownMenuTrigger asChild>
        <Button variant="shadow" size="default" className="px-2 xl:w-[270px]">
          <p className="text-xl font-bold">Abc@gmail.com</p>

          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-full border-[2px] border-solid border-[#E5BA54] !bg-[#2B0600] shadow-[0_0_10px_0_#FDCB5A66] xl:w-[270px]">
        <DropdownMenuItem>
          <Button variant="shadow" size="auto" className="w-full">
            Liên kết ví
          </Button>
        </DropdownMenuItem>

        <DropdownMenuItem>
          <Button variant="shadow" size="auto" className="w-full">
            Xem profile
          </Button>
        </DropdownMenuItem>

        <DropdownMenuItem>
          <Button variant="shadow" size="auto" className="w-full">
            Đổi mật khẩu
          </Button>
        </DropdownMenuItem>

        <DropdownMenuItem>
          <Button variant="shadow" size="auto" className="w-full">
            Đăng xuất
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileBtn;
