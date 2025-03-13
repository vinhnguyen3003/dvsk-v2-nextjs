import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

interface IProps {
  name: string;
  image: string;
  role: string;
}

const HomePartnersItem = ({ item }: { item: IProps }) => {
  return (
    <div className="rounded-2xl bg-whiteBase font-medium text-black">
      <div className="flex h-[100px] w-full items-center justify-center rounded-2xl md:h-[224px]">
        <Image
          alt={item.name}
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
          width={300}
          height={224}
          className="h-full w-full rounded-t-2xl object-contain py-4 md:h-[120px] md:w-[173px] md:py-0"
        />
      </div>
      <div className="p-2 md:p-6">
        <p className="text-xs md:text-base">{item.role}</p>
      </div>
    </div>
  );
};

export default HomePartnersItem;
