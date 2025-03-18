import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

import {
  EMPTY_DISPLAY_PATTERN,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import { LEVEL_UP_REQUIREMENTS_WITH_BENEFITS } from "@/constants/profile";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { formatCommaAndDotForBalance } from "@/utils/format";

const LevelCommissionDisplay = () => {
  const currentLevel = useAppSelector((state) => state.profile.currentLevel);
  const { rubyAmount } = useAppSelector((state) => state.profile.userData);
  const { totalCommissionAmount } = useAppSelector(
    (state) => state.profile.commissionData,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const rubyAmountFormatted = isConnectedWallet
    ? formatCommaAndDotForBalance(rubyAmount)
    : EMPTY_DISPLAY_PATTERN;
  const rubyReceivedFormatted = isConnectedWallet
    ? formatCommaAndDotForBalance(totalCommissionAmount)
    : EMPTY_DISPLAY_PATTERN;

  const levelData = LEVEL_UP_REQUIREMENTS_WITH_BENEFITS.find(
    (item) => item.level === currentLevel,
  );

  const bgStyleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "from-[#D9DFE000] to-[#E7EBEB]";
      case 2:
        return "from-[#F4F4ED00] to-[#A4D3B5]";
      case 3:
        return "from-[#F4F4ED33] to-[#5381CA]";
      case 4:
        return "from-[#F4F4ED33] to-[#741997]";
      case 5:
        return "from-[#E1685733] to-[#C35242]";
      default:
        return "from-[#D9DFE000] to-[#E7EBEB]";
    }
  }, [currentLevel]);

  const itemBgStyleByLevel = useMemo(() => {
    switch (currentLevel) {
      case 1:
        return "from-[#F4F4ED] to-[#D9DFE0]";
      case 2:
        return "from-[#F4F4ED] to-[#E1F0E6]";
      case 3:
        return "from-[#F4F4ED] to-[#BCD4FA]";
      case 4:
        return "from-[#F4F4ED] to-[#DAB5FF]";
      case 5:
        return "from-[#F4F4ED] to-[#F0BDC0]";
      default:
        return "from-[#F4F4ED] to-[#D9DFE0]";
    }
  }, [currentLevel]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 lg:flex-row">
      <div
        className={cn(
          "relative flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl border border-solid border-[#A2AFB1] bg-gradient-radial-to-middle lg:h-[106px]",
          bgStyleByLevel,
        )}
      >
        <div className="absolute h-full w-full overflow-hidden opacity-50">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
            alt="background"
            fill
            className="object-cover"
          />
        </div>
        <h2 className="bg-gradient-to-b from-[#741E06] to-[#B42700] bg-clip-text text-[32px] font-bold uppercase text-transparent">
          {levelData?.label}
        </h2>
      </div>

      <LevelCommissionItem title="Số dư Ruby" className={itemBgStyleByLevel}>
        <div className="flex items-center justify-between">
          <p className="font-garamond text-lg font-medium lg:text-xl">
            {rubyAmountFormatted}
          </p>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={16}
            height={16}
          />
        </div>
      </LevelCommissionItem>
      <LevelCommissionItem title="Ruby đã nhận" className={itemBgStyleByLevel}>
        <div className="flex items-center justify-between">
          <p className="font-garamond text-lg font-medium lg:text-xl">
            {rubyReceivedFormatted}
          </p>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={16}
            height={16}
          />
        </div>
      </LevelCommissionItem>
      <LevelCommissionItem
        title="Lịch sử nhận thưởng"
        className={itemBgStyleByLevel}
      >
        <Link
          href="/profile/reward-history"
          className="text-lg font-bold underline"
        >
          Xem chi tiết
        </Link>
      </LevelCommissionItem>
    </div>
  );
};

export default LevelCommissionDisplay;

const LevelCommissionItem = ({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-24 w-full flex-col gap-4 rounded-2xl border border-solid border-[#A2AFB1] bg-gradient-radial-to-middle px-6 py-4 lg:h-[106px]",
        className,
      )}
    >
      <h3 className="text-sm font-bold text-[#A63B2C] lg:text-xl">{title}</h3>
      {children}
    </div>
  );
};
