import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeDesktopFlag = () => {
  const listData = [
    { content: "Nhân Vật", title: "Tìm hiểu" },
    { content: "Gameplay", title: "Tìm hiểu" },
    { content: "Cốt Truyện", title: "Tìm hiểu" },
    { content: "5 sao", title: "Săn tướng" },
  ];

  return (
    <div className="fixed lg:block hidden right-0 min-[1920px]:right-[calc((100vw-1920px)/2)] top-1/2 translate-y-[-50%] text-white">
      <div className="flex flex-col items-center justify-center">
        <Image
          alt=""
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flagpole.png`}
          width={240}
          height={28}
        />

        <div className="relative">
          <Image
            alt=""
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flaga.png`}
            width={172}
            height={433}
          />

          <div className="absolute max-w-[124px] w-full top-[12px] left-1/2 translate-x-[-50%]">
            <div className="relative mb-2">
              <Image
                alt=""
                src={`${GET_STATIC_IMAGE_URL}/assets/images/home/buy-gift.png`}
                width={124}
                height={84}
              />
              <p className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] whitespace-nowrap text-xl text-center bg-gradient-to-b from-[#0D49AA]  to-[#030F22] font-bold bg-clip-text text-transparent">
                Mua hộp quà
              </p>
            </div>

            {listData.map((item, index) => {
              return (
                <div key={index} className="relative mb-2">
                  <Image
                    alt="step"
                    src={`${GET_STATIC_IMAGE_URL}/assets/images/home/step.png`}
                    width={124}
                    height={60}
                  />
                  <div className="absolute text-sm font-medium top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] whitespace-nowrap text-center bg-gradient-to-b from-[#0D49AA]  to-[#030F22]  bg-clip-text text-transparent">
                    <p className="text-whiteBase">{item.title}</p>
                    <p className="text-[#E5BA54]">{item.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDesktopFlag;
