import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomePartnersItem from "./HomePartnersItem";

const HomePartners = () => {
  const listPartner = [
    {
      image: "Vinachain-logo.png",
      name: "Vinachain",
      role: "Vinachain không chỉ đơn thuần là một sàn giao dịch; đó là một hệ sinh thái công nghệ Blockchain tiên tiến, nơi đồng tiền VPC đóng vai trò then chốt. Với tiêu chí an toàn, ổn định và tin cậy, Vinachain mang đến giải pháp đột phá cho doanh nghiệp và người dùng, kết nối họ trong một mạng lưới giao dịch minh bạch và hiệu quả.",
    },
    {
      image: "Webuys-logo.png",
      name: "Webuys",
      role: "Webuys là sàn thương mại điện tử quốc tế, sử dụng Blockchain để cung cấp giải pháp tiêu dùng, thanh toán, quản lý, kiểm toán và vận hành, tạo đột phá trong bán hàng và thanh toán.",
    },
    {
      image: "Vietsmile-logo.png",
      name: "Vietsmile",
      role: "Vietsmile được tạo ra với các nền tảng mạng xã hội đa phương tiện đồng thời là doanh nghiệp cung cấp hàng trăm giải pháp hữu ích cho cá nhân và Doanh nghiệp như : Quản lý bán hàng, xây dựng giải pháp kinh doanh, quản lý tồn kho, quản lý thu chi….",
    },
    {
      image: "Bitrefund-logo.png",
      name: "Bitrefund",
      role: "Bitrefund là sàn giao dịch crypto mang đến sự an toàn và tin cậy tuyệt đối. Tại đây, bạn có thể giao dịch các đồng tiền như BTC, ETH và BFT một cách dễ dàng và hiệu quả. Với nền tảng ổn định và công nghệ tiên tiến, Bitrefund đảm bảo mỗi giao dịch của bạn diễn ra mượt mà như lướt sóng trên biển cả.",
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-20 md:h-[1080px] md:py-40">
      <Image
        alt="sponsors-image"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/sponsors-bg.png`}
        width={1608}
        height={654}
        className="absolute h-full w-full"
      />
      <Image
        alt="sponsors-bg-blur-image"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/sponsors-bg-blur.png`}
        width={1608}
        height={654}
        className="absolute top-0 h-full w-full"
      />

      <div className="relative h-full w-full px-4 md:px-6">
        <div className="mb-6 w-full text-center md:mb-20">
          <TitleTag>
            <p>Đối Tác Và Tài Trợ</p>
          </TitleTag>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
          {listPartner.map((item, index) => {
            return <HomePartnersItem item={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePartners;
