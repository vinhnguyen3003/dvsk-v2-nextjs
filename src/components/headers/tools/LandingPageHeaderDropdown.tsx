"use client";

import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";

interface MenuItem {
  alias: string;
  title: string;
}

interface Props {
  title?: string;
  menuItems: MenuItem[];
  onSelect: (alias: string) => void;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const LandingPageHeaderDropdown = (props: Props) => {
  const { title, menuItems, onSelect, open, onOpenChange } = props;

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          size="default"
          className="h-11 bg-[#082C66] px-2 text-[#F4F4ED] hover:bg-[#082C66]/80 xl:w-[270px]"
        >
          <p>{title}</p>
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="mt-2 w-full rounded-md border-[2px] border-solid border-[#082C66] !bg-[#082C66] xl:w-[270px]">
        {menuItems.map((item) => (
          <DropdownMenuItem
            key={item.alias}
            className="flex cursor-pointer justify-center rounded-lg px-8 py-2 text-[16px] text-whiteBase transition-all hover:bg-[#99B8EA] hover:text-[#0D49AA] lg:text-xl"
            onClick={() => onSelect(item.alias)}
          >
            {item.title}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
