import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeGameIntroduction = () => {
  return (
    <div className="items-center h-[1000px] justify-center flex relative">
      <Image
        alt=""
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-introduct-cloud-blur.png`}
        width={1608}
        height={654}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <Image
        alt=""
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-introduct-cloud.png`}
        width={1608}
        height={654}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <div className="relative">
        <Image
          alt=""
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/introduction-scroll.png`}
          width={1608}
          height={654}
        />

        <div className="absolute top-0 left-0 flex items-center gap-12 p-28">
          <div className="flex-1">
            <video
              autoPlay
              controls
              muted
              width={700}
              height={450}
              className="rounded-lg border-[2px] border-solid border-[#FFF1BE]"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/video-introduction.mp4`}
            ></video>
          </div>

          <div className="flex-1">
            <div className="mb-10">
              <span className="text-5xl text-[#EDCC7F] font-semibold mr-1">
                Đại Việt Sử Ký
              </span>
              <span className="text-2xl font-semibold text-whiteBase">
                toàn thư là bộ chính sử Việt Nam xưa nhất còn tồn tại nguyên vẹn
                đến ngày nay, là di sản vô giá của văn hóa dân tộc. Đội ngũ sản
                xuất đã thiết kế những dấu ấn đậm bản sắc dân tộc như: nhà sàn,
                nón lá, lũy tre, chim hồng hạc, trang phục áo dài và trang phục
                tướng quân Việt Nam xưa.
              </span>
            </div>

            <p className="text-2xl font-semibold text-whiteBase">
              Với sứ mệnh mang lịch sử đến gần với giới trẻ Việt Nam, đội ngũ
              Vietsmile đã phát hành game lịch sử mang tên Đại Việt sử ký vào
              tháng 2 năm 2024. Trong game, người chơi hóa thân thành các tướng
              anh hùng Đại Việt, sử dụng trí thông minh, tài mưu lược và kỹ năng
              để xây dựng giang sơn, mở rộng bờ cõi, điều hành đất nước, và
              chống giặc ngoại xâm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeGameIntroduction;
