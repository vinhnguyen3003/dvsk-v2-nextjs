import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

interface IProps {
  name: string;
  image: string;
}

const HomePartnersItem = ({ item }: { item: IProps }) => {
  return (
    <div className="rounded-2xl bg-whiteBase font-medium text-black">
      <div className="h-[100px] w-full rounded-2xl md:h-[224px]">
        <Image
          alt={item.name}
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
          width={300}
          height={224}
          className="h-full w-full rounded-t-2xl object-cover"
        />
      </div>
      <div className="p-2 md:p-6">
        <p className="text-xs md:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>
  );
};

export default HomePartnersItem;
