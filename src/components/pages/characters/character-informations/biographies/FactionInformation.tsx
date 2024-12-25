import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const FactionInformation = () => {
  return (
    <div className="mt-12 flex flex-col items-center lg:mt-24 lg:flex-row lg:items-start lg:gap-8">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/flag-sample.png`}
        alt="flag"
        width={440}
        height={360}
        className="h-[120px] w-[140px] lg:h-[360px] lg:w-[440px]"
      />
      <div className="flex flex-col items-center lg:items-start">
        <span className="mt-4 text-2xl font-bold lg:text-6xl">
          Tây Quang Thành
        </span>
        <div className="mt-6 text-justify text-base leading-7 lg:mt-6 lg:text-2xl lg:leading-9">
          Nằm ở biên giới phía tây vương quốc, được bao bọc bởi núi non hiểm trở
          và sông lớn, tạo thành phòng tuyến tự nhiên. Ban đầu là pháo đài trọng
          yếu chống xâm lược, thành phố dần trở thành biểu tượng của hòa hợp văn
          hóa và giao thương chiến lược. Nổi tiếng với lễ hội ánh sáng, Tây
          Quang Thành tượng trưng cho lòng trung nghĩa và sức sống mãnh liệt.
          Qua nhiều cuộc tấn công, đặc biệt trận Tây Quang Phản Kích, nơi đây
          khẳng định danh xưng thành bất khả xâm phạm, là biểu tượng của lòng
          trung thành và hy vọng.
        </div>
      </div>
    </div>
  );
};

export default FactionInformation;
