"use client";

import { ReactNode } from "react";
import { ChevronDown, MailIcon } from "lucide-react";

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
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
}

interface Props {
  title?: string;
  menuItems: MenuItem[];
  onSelect: (alias: string) => void;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  email?: string;
}

export const HeaderDropdown = (props: Props) => {
  const { title, menuItems, onSelect, open, onOpenChange, email } = props;

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="shadow" size="default" className="px-2 xl:w-[270px]">
          <p className="truncate text-base font-bold lg:text-xl">{title}</p>
          <ChevronDown className="ml-1" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-full rounded-xl border-[2px] border-solid border-[#E5BA54] !bg-[#2B0600] p-4 shadow-[0_0_10px_0_#FDCB5A66] xl:w-[270px]">
        {email && (
          <DropdownMenuItem className="mb-3">
            <Button
              variant="ghost"
              size="auto"
              className="w-full justify-start gap-2"
            >
              <MailIcon size={30} className="text-[#F4F4ED]" />
              <p className="text-sm font-bold text-[#F4F4ED] [text-shadow:0_0_5px_rgba(253,_203,_90,_0.70)]">
                {email}
              </p>
            </Button>
          </DropdownMenuItem>
        )}

        {menuItems.map((item) => (
          <DropdownMenuItem key={item.alias} className="mb-3">
            <Button
              variant="shadow"
              size="auto"
              className="w-full justify-start gap-2"
              onClick={() => onSelect(item.alias)}
            >
              {item.prefixIcon}

              {item.title}

              {item.suffixIcon}
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
