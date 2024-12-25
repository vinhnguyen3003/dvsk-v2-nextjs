import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

interface IProps {
  title: string;
  content: string;
}

const HomeDesktopFlagStepItem = ({ item }: { item: IProps }) => {
  return (
    <div className="relative mb-2 flex items-center justify-center">
      <Image
        alt="step"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/step.png`}
        width={124}
        height={60}
      />
      <div className="absolute mx-[10px] whitespace-nowrap bg-gradient-to-b from-[#0D49AA] to-[#030F22] bg-clip-text text-center text-sm font-medium text-transparent">
        <p className="text-whiteBase">{item.title}</p>
        <p className="text-[#E5BA54]">{item.content}</p>
      </div>
    </div>
  );
};

export default HomeDesktopFlagStepItem;
