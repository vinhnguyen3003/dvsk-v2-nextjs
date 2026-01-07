import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

interface Props {
  onClick: () => void;
  className?: string;
}

const NextButton = (props: Props) => {
  const { onClick, className } = props;

  return (
    <div
      onClick={onClick}
      className={cn(
        "absolute right-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer lg:-right-10",
        className,
      )}
    >
      <Image
        alt="next"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/elite/right-arrow.png`}
        width={24}
        height={45}
        className="h-[45px] w-[21px] lg:w-[24px]"
      />
    </div>
  );
};

export default NextButton;
