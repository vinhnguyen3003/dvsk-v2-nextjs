import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const RoadmapThumbnailGrid = () => {
  return (
    <div className="flex w-full flex-col gap-10">
      <div className="relative flex h-[500px] w-full gap-10 [clip-path:polygon(0%_0,100%_0%,100%_75%,0%_100%)]">
        <div className="absolute left-0 top-0 flex h-full w-[38%] items-center justify-center bg-[#EDADC7] [clip-path:polygon(0%_0,94%_0%,68%_100%,0%_100%)]">
          <span
            className="-translate-x-[20%] font-oswald text-[168px] font-bold text-[#000500]"
            style={{ writingMode: "sideways-lr" }}
          >
            2024
          </span>
        </div>
        <div
          className="group absolute right-0 top-0 h-full w-[72%] cursor-pointer bg-cover bg-center [clip-path:polygon(15%_0,100%_0%,100%_75%,1%_100%)]"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-thumbnail-1.png)`,
          }}
        >
          <div className="scale-y-1 flex h-full w-full origin-bottom justify-center bg-[#5171A5] pl-[18%] pt-[4%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex flex-1 flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                Tham gia ngay
              </span>
              <span className="text-xl leading-snug">
                Nhân vật của bạn sẽ chinh phục những con đường riêng biệt, duy
                nhất và đậm chất cá nhân. Đội ngũ phát triển của chúng tôi không
                ngừng sáng tạo, mang đến những bản cập nhật mới nhất. Liên tục
                bổ sung vật phẩm mới qua các đợt phát hành và hợp tác chiến
                lược. Điều này không chỉ giúp nâng cấp kỹ năng và sức mạnh nhân
                vật mà còn mang đến trải nghiệm mới mẻ. Thế giới game mở rộng
                với thử thách mới, sự kiện đặc biệt và nhiệm vụ hấp dẫn, đảm bảo
                bạn luôn có điều để khám phá và chinh phục.
              </span>
            </div>
            <div className="h-full w-[40%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-character-1.png`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-28 flex h-[540px] w-full gap-10 [clip-path:polygon(0%_20%,100%_0%,100%_100%,0%_85%)]">
        <div
          className="group w-2/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-thumbnail-2.png)`,
          }}
        >
          <div className="scale-y-1 relative flex h-full w-full origin-bottom overflow-hidden bg-[#5171A5] pl-[6%] pt-[16%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex w-[60%] flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                Nhận Tướng Mạnh
              </span>
              <span className="text-xl leading-snug">
                Với tính năng Mua, Chọn và Khóa Hộp Quà Ngẫu Nhiên, người chơi
                sẽ có cơ hội mua hộp quà đặc biệt và nhận những tướng mạnh ngẫu
                nhiên. Tham gia sự kiện và thu thập vật phẩm quý giá để đổi lấy
                phần thưởng hấp dẫn. Nâng cấp tướng của bạn và trở thành người
                dẫn đầu! Tính năng này mang đến sự bất ngờ và hồi hộp khi mở hộp
                quà và khám phá những tướng mạnh. Tham gia ngay để trải nghiệm
                cảm giác hồi hộp và sở hữu tướng mạnh mẽ nhất!
              </span>
            </div>
            <div className="absolute -right-[8%] bottom-0 w-[50%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-character-2.png`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
        <div
          className="group w-1/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-thumbnail-3.png)`,
          }}
        >
          <div className="scale-y-1 flex h-full w-full origin-bottom flex-col items-center justify-center gap-6 bg-[#5171A5] pl-[6%] pt-[8%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="w-[110px]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-crown.png`}
                alt="crown"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
            <div className="flex max-w-[90%] flex-1 flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                Khám Phá Thế Giới Game
              </span>
              <span className="text-xl leading-snug">
                Với tính năng Mua, Chọn và Khóa Hộp Quà Ngẫu Nhiên! Người chơi
                sẽ có cơ hội mua hộp quà đặc biệt và nhận những tướng mạnh ngẫu
                nhiên. Tham gia sự kiện và thu thập vật phẩm quý giá để đổi lấy
                những phần thưởng hấp dẫn. Nâng cấp tướng của bạn và trở thành
                người dẫn đầu!
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-20 flex h-[580px] w-full gap-10 [clip-path:polygon(0%_0,100%_14%,100%_100%,0%_100%)]">
        <div
          className="group w-1/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-thumbnail-4.png)`,
          }}
        >
          <div className="scale-y-1 flex h-full w-full origin-bottom flex-col items-center justify-center gap-6 bg-[#5171A5] pl-[6%] pt-[8%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="w-[88px]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-arrows.png`}
                alt="arrow"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
            <div className="flex max-w-[90%] flex-1 flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                Nhận Phần Thưởng Cuối Sự Kiện
              </span>
              <span className="text-xl leading-snug">
                Cuối mỗi sự kiện, bạn sẽ nhận được các vật phẩm thưởng hoặc tài
                nguyên quý giá. Càng mạnh, bạn càng chinh phục được nhiều hơn và
                phần thưởng càng hấp dẫn. Những vật phẩm và tài nguyên này có
                thể buôn bán hoặc trao đổi, mang đến trải nghiệm phong phú và đa
                dạng. Hãy tham gia ngay để thu thập những phần thưởng đáng mơ
                ước!
              </span>
            </div>
          </div>
        </div>
        <div
          className="group w-2/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-thumbnail-5.png)`,
          }}
        >
          <div className="scale-y-1 relative flex h-full w-full origin-bottom bg-[#5171A5] pl-[6%] pt-[12%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex w-[60%] flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                Khám Phá Cốt Truyện Đằng Sau Mỗi Vị Tướng
              </span>
              <span className="text-xl leading-snug">
                Trong thế giới huyền bí và kịch tính, mỗi vị tướng không chỉ là
                chiến binh mạnh mẽ mà còn là một câu chuyện chưa từng được kể.
                Khám phá cốt truyện đằng sau mỗi tướng và để mình bị cuốn vào
                những bí mật và những trận chiến đầy vinh quang. Nếu may mắn sở
                hữu tướng với kỹ năng độc nhất hoặc binh chủng đặc thù, bạn đã
                nắm giữ điều kỳ diệu. Mỗi tướng là mảnh ghép trong bức tranh
                toàn cảnh, góp phần tạo nên sự đa dạng và sâu sắc. Tham gia ngay
                để viết nên câu chuyện của riêng bạn!
              </span>
            </div>
            <div className="absolute -right-[8%] bottom-0 w-[50%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/roadmap-character-3.png`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapThumbnailGrid;
