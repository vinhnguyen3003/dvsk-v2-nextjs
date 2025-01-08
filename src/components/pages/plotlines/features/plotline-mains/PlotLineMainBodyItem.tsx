"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface PlotLineMainBodyItemProps {
  logo: string;
  name: string;
  background: string;
  directTo?: string;
}

const PlotLineMainBodyItem = ({
  logo,
  name,
  background,
  directTo,
}: PlotLineMainBodyItemProps) => {
  const route = useRouter();

  const handleDirectTo = () => {
    if (directTo) {
      route.push(directTo);
    }
  };

  return (
    <div
      onClick={handleDirectTo}
      className="group relative flex h-[200px] w-full cursor-pointer items-center justify-center border border-solid border-[#566668] lg:h-64 lg:w-[490px] xl:w-[580px] 2xl:w-[788px]"
    >
      <div className="relative z-10 mb-10 h-20 w-20 transition-all duration-700 group-hover:opacity-0 lg:h-[108px] lg:w-[108px]">
        <Image src={logo} alt="plotline-item" fill className="object-contain" />
      </div>
      <div className="absolute z-0 h-full w-full">
        <Image
          src={background}
          alt="plotline-item-background"
          layout="fill"
          objectFit="cover"
        />
        <div className="absolute inset-full z-20 h-full w-full -translate-x-full -translate-y-full bg-black/50 transition-all duration-700 group-hover:bg-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 z-10 h-[60px] w-full bg-[#030F22] lg:h-[55px]">
        <p className="text-center font-utmSpring text-2xl capitalize leading-[60px] text-[#FFF2D3] lg:leading-[55px]">
          {name}
        </p>
      </div>
    </div>
  );
};

export default PlotLineMainBodyItem;
