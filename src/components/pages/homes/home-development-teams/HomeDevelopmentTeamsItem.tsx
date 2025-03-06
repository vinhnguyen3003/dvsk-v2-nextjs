import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

interface IProps {
  name: string;
  image: string;
  role: string;
}

const HomeDevelopmentTeamsItem = ({ item }: { item: IProps }) => {
  return (
    <div className="rounded-2xl bg-whiteBase p-2 text-base font-medium text-black md:p-6 md:text-2xl">
      <div className="mb-3 h-[121px] w-full rounded-2xl md:mb-8 md:h-[200px] md:w-full">
        <Image
          alt={item.name}
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
          width={300}
          height={224}
          className="h-full w-full rounded-2xl object-contain"
        />
      </div>
      <p className="mb-2 md:mb-4">{item.name}</p>
      <p>{item.role}</p>
    </div>
  );
};

export default HomeDevelopmentTeamsItem;
