import { IRoadmapItem } from "@/types/landingPage";
import { DEVELOPMENT_ROADMAP } from "./roadmap";

export const INFO_CARD_LIST = [
  {
    id: 7,
    title: "Tầm nhìn",
    content:
      "Đại Việt Sử Ký được xây dựng với tầm nhìn dài hạn. Trong và sau năm 2024, mục tiêu của chúng tôi là từng bước phát triển một thương hiệu đa phương tiện. Chúng tôi tận dụng tài năng sẵn có trong đội ngũ, cùng với sự hỗ trợ từ các tài năng mới. Chúng tôi đã bắt đầu lên kế hoạch cho tương lai của Đại Việt Sử Ký trong những năm tới, cùng sự tham gia của tất cả các thành viên.",
    tickerKey: 1,
  },
  {
    id: 6,
    title: "Cộng đồng",
    content:
      "Cộng đồng là yếu tố cốt lõi trong thời đại này. Chính cộng đồng là trái tim của tầm nhìn mà chúng tôi đề ra, luôn giữ mối gắn kết bền vững với các thành viên của Đại Việt Sử Ký, dù họ ở đâu. Ngoài những sự kiện thú vị và bất ngờ sắp tới, chúng tôi cam kết minh bạch trong mọi hoạt động, cung cấp các bản cập nhật thường xuyên cho cộng đồng.",
    tickerKey: 2,
  },
  {
    id: 5,
    title: "Nội dung",
    content:
      "Đại Việt Sử Ký sẽ ra mắt với nội dung hoàn chỉnh. Ngay sau khi ra mắt, game sẽ liên tục cập nhật nội dung mới hàng tháng. Một cuộc phiêu lưu hấp dẫn đang chờ đón bạn trong những tuần tới!",
    tickerKey: 3,
  },
  {
    id: 4,
    title: "Sản phẩm",
    content:
      "Trong thời gian qua, mục tiêu của chúng tôi luôn là cung cấp sản phẩm, thiết kế, trải nghiệm người dùng và lối chơi hàng đầu. Chúng tôi đặt trọng tâm vào việc sáng tạo lối chơi và xây dựng nhân vật đặc sắc, tạo ra những sự khác biệt nổi bật và một thế giới thống nhất. Mọi chi tiết đều được chúng tôi chăm chút tỉ mỉ, và điều đó sẽ được thể hiện rõ ràng!",
    tickerKey: 4,
  },
  {
    id: 3,
    title: "Sự kiện",
    content:
      "Tham gia ngay để nhận quà tặng trong game độc đáo. Mỗi tháng đều có sự kiện và event đầy lôi cuốn.",
    tickerKey: 5,
  },
  {
    id: 2,
    title: "Cập nhật",
    content:
      "Nhân vật của bạn sẽ chinh phục những con đường riêng biệt, duy nhất và đậm chất cá nhân. Đội ngũ phát triển của chúng tôi không ngừng sáng tạo, mang đến những bản cập nhật mới nhất. Liên tục bổ sung nhiều vật phẩm mới thông qua các đợt phát hành và hợp tác chiến lược.",
    tickerKey: 1,
  },
  {
    id: 1,
    title: "Di sản",
    content:
      "Hãy tham gia vào trò chơi. Mỗi vị tướng sẽ thấy con đường của mình tiến triển dọc theo câu chuyện chính. Bạn sẽ nhận được vật phẩm quý giá, và một số vị tướng sẽ được nâng cấp vượt bậc - không bao giờ bị hạ cấp",
    tickerKey: 2,
  },
];

export const LAUNCHING_ROADMAP_DATA: Record<number, IRoadmapItem> = {
  2025: {
    year: "2025",
    data: [
      {
        title: `Quý 1 (${DEVELOPMENT_ROADMAP[2025][0].timeLine}): ${DEVELOPMENT_ROADMAP[2025][0].title}`,
        content: DEVELOPMENT_ROADMAP[2025][0].content,
        image: "roadmap-character-1.png",
        thumbnailImage: "roadmap-thumbnail-1.png",
      },
      {
        title: `Quý 2 (${DEVELOPMENT_ROADMAP[2025][1].timeLine}): ${DEVELOPMENT_ROADMAP[2025][1].title}`,
        content: DEVELOPMENT_ROADMAP[2025][1].content,
        image: "roadmap-character-2.png",
        thumbnailImage: "roadmap-thumbnail-2.png",
      },
      {
        title: "Khám Phá Thế Giới Game",
        content: [
          'Với tính năng "Mua, Chọn và Khóa Hộp Quà Ngẫu Nhiên"! Người chơi sẽ có cơ hội mua hộp quà đặc biệt và nhận những tướng mạnh ngẫu nhiên. Tham gia sự kiện và thu thập vật phẩm quý giá để đổi lấy những phần thưởng hấp dẫn. Nâng cấp tướng của bạn và trở thành người dẫn đầu!',
        ],
        image: "roadmap-crown.png",
        thumbnailImage: "roadmap-thumbnail-3.png",
      },
      {
        title: `Quý 3 (${DEVELOPMENT_ROADMAP[2025][2].timeLine}): ${DEVELOPMENT_ROADMAP[2025][2].title}`,
        content: DEVELOPMENT_ROADMAP[2025][2].content,
        image: "roadmap-arrows.png",
        thumbnailImage: "roadmap-thumbnail-4.png",
      },
      {
        title: `Quý 4 (${DEVELOPMENT_ROADMAP[2025][3].timeLine}): ${DEVELOPMENT_ROADMAP[2025][3].title}`,
        content: DEVELOPMENT_ROADMAP[2025][3].content,
        image: "roadmap-character-3.png",
        thumbnailImage: "roadmap-thumbnail-5.png",
      },
    ],
  },
  2026: {
    year: "2026",
    data: [
      {
        title: `Quý 1 (${DEVELOPMENT_ROADMAP[2026][0].timeLine}): ${DEVELOPMENT_ROADMAP[2026][0].title}`,
        content: DEVELOPMENT_ROADMAP[2026][0].content,
        image: "roadmap-character-1.png",
        thumbnailImage: "roadmap-thumbnail-1.png",
      },
      {
        title: `Quý 2 (${DEVELOPMENT_ROADMAP[2026][1].timeLine}): ${DEVELOPMENT_ROADMAP[2026][1].title}`,
        content: DEVELOPMENT_ROADMAP[2026][1].content,
        image: "roadmap-character-2.png",
        thumbnailImage: "roadmap-thumbnail-2.png",
      },
      {
        title: "Khám Phá Thế Giới Game",
        content: [
          'Với tính năng "Mua, Chọn và Khóa Hộp Quà Ngẫu Nhiên"! Người chơi sẽ có cơ hội mua hộp quà đặc biệt và nhận những tướng mạnh ngẫu nhiên. Tham gia sự kiện và thu thập vật phẩm quý giá để đổi lấy những phần thưởng hấp dẫn. Nâng cấp tướng của bạn và trở thành người dẫn đầu!',
        ],
        image: "roadmap-crown.png",
        thumbnailImage: "roadmap-thumbnail-3.png",
      },
      {
        title: `Quý 3 (${DEVELOPMENT_ROADMAP[2026][2].timeLine}): ${DEVELOPMENT_ROADMAP[2026][2].title}`,
        content: DEVELOPMENT_ROADMAP[2026][2].content,
        image: "roadmap-arrows.png",
        thumbnailImage: "roadmap-thumbnail-4.png",
      },
      {
        title: `Quý 4 (${DEVELOPMENT_ROADMAP[2026][3].timeLine}): ${DEVELOPMENT_ROADMAP[2026][3].title}`,
        content: DEVELOPMENT_ROADMAP[2026][3].content,
        image: "roadmap-character-3.png",
        thumbnailImage: "roadmap-thumbnail-5.png",
      },
    ],
  },
};
