import { DevelopmentRoadmap } from "@/types/roadmap";

export const TIMELINE_LIST = [2024, 2025, 2026, 2027];
export const DEVELOPMENT_ROADMAP: Record<number, DevelopmentRoadmap> = {
  2024: [
    {
      timeLine: "Tháng 1 - Tháng 3",
      title: "Giai đoạn khởi động & chuẩn bị",
      content: [
        "Hoàn thiện các khâu lên ý tưởng, concept art & thiết kế ban đầu.",
        "Xây dựng và thử nghiệm phiên bản Alpha nội bộ để kiểm tra các chức năng cốt lõi.",
      ],
    },
    {
      timeLine: "Tháng 4",
      title: "Ra mắt phiên bản thử nghiệm",
      content: [
        "Ra mắt phiên bản trò chơi thử nghiệm (Beta) cho cộng đồng người chơi, thu thập phản hồi và hiệu chỉnh.",
      ],
    },
    {
      timeLine: "Tháng 9",
      title: "Nâng cấp trải nghiệm người chơi",
      content: [
        "Nâng cấp đồ hoạ toàn diện, cải thiện chất lượng hình ảnh và hiệu ứng thị giác, tạo nên trải nghiệm sống động hơn cho game.",
      ],
    },
    {
      timeLine: "Tháng 12",
      title: "Mở rộng nội dung và cốt truyện",
      content: [
        "Đẩy mạnh xây dựng cốt truyện, mở rộng bối cảnh và nền văn hóa của game nhằm tăng tính gắn kết cho người chơi.",
      ],
    },
  ],
  2025: [
    {
      timeLine: "Tháng 2",
      title: "Sự kiện đặc biệt và khởi động năm mới",
      content: [
        "Tổ chức sự kiện Tết Nguyên Đán với nhiều hoạt động, quà tặng và ưu đãi đặc biệt nhằm đón mừng năm mới và thu hút người chơi mới.",
      ],
    },
    {
      timeLine: "Tháng 5",
      title: "Ra mắt hệ sinh thái NFT",
      content: [
        "Ra mắt sàn giao dịch NFT, phát hành và tích hợp nền tảng giao dịch NFT, mở rộng hệ sinh thái kinh tế trong game.",
      ],
    },
    {
      timeLine: "Tháng 7 - Tháng 9",
      title: "Tối ưu hệ thống và chuẩn bị hợp tác",
      content: [
        "Cải tiến chức năng, tối ưu trải nghiệm người dùng và chuẩn bị các tính năng bổ sung cho hệ sinh thái NFT.",
        "Tăng cường bảo mật và hiệu suất hệ thống, thu thập phản hồi từ người chơi để cải tiến.",
      ],
    },
    {
      timeLine: "Tháng 12",
      title: "Hợp tác đặc biệt và ra mắt bộ sưu tập NFT Văn Hóa",
      content: [
        "Kết hợp với Vinachain ra mắt bộ NFT về văn hoá chống giặc ngoại xâm của Việt Nam, góp phần bảo tồn và quảng bá giá trị văn hoá truyền thống, đồng thời tạo dấu ấn riêng cho game.",
      ],
    },
  ],
};
