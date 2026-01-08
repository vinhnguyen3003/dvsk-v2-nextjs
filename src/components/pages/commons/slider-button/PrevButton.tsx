import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

interface Props {
  onClick: () => void;
  className?: string;
}

const PrevButton = (props: Props) => {
  const { onClick, className } = props;

  return (
    <div
      onClick={onClick}
      className={cn(
        "absolute left-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer lg:-left-10",
        className,
      )}
    >
      <Image
        alt="prev"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/elite/left-arrow.png`}
        width={24}
        height={45}
        className="h-[45px] w-[21px] lg:w-[24px]"
      />
    </div>
  );
};

export default PrevButton;
