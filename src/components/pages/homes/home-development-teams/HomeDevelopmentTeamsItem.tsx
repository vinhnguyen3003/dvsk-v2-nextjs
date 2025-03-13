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
      <div className="mb-3 h-auto w-full rounded-2xl md:mb-8 md:h-[200px] md:w-full">
        <Image
          alt={item.name}
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
          width={600}
          height={404}
          className="h-full w-full rounded-2xl object-contain"
        />
      </div>
      <p className="text-center">{item.name}</p>
      <p className="text-center">{item.role}</p>
    </div>
  );
};

export default HomeDevelopmentTeamsItem;
