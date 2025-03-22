import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";

const LoadingTable = ({}) => {
  return (
    <div className="flex justify-center">
      <div className="flex h-[500px] w-[500px] flex-col items-center justify-center gap-0 border-none bg-transparent outline-none ring-0">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
          alt="logo"
          width={200}
          height={200}
          className="object-contain"
        />

        <div className="flex w-8 flex-row flex-nowrap items-center justify-between">
          {Array.from({ length: 4 }).map((_, index) => (
            <span
              key={index}
              className={`animate-grow h-7 w-1 bg-[#6B0E01] delay-[${index * 150}ms]`}
            />
          ))}
          <div className="" />
        </div>
      </div>
    </div>
  );
};

export default LoadingTable;
