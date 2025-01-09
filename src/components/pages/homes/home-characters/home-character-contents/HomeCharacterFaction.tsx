import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeCharacterFaction = ({
  faction,
}: {
  faction: { name: string; image: string; description: string };
}) => {
  return (
    <div className="flex items-center gap-1 md:gap-7">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${faction.image}`}
        alt="flag"
        width={140}
        height={100}
        className="w-[80px] md:w-[120px]"
      />
      <span className="mb-3 font-utmSpring text-2xl text-[#0D49AA] md:text-4xl">
        {faction.name}
      </span>
    </div>
  );
};

export default HomeCharacterFaction;
