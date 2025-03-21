/* eslint-disable max-lines */
import {
  CastleName,
  CharacterPhaseType,
  StarFilterType,
} from "@/types/character";

export const StarFilterList = [
  {
    name: "Tất cả",
    value: StarFilterType.All,
    isHiddenIcon: true,
  },
  {
    name: "5",
    value: StarFilterType.Five,
  },
  {
    name: "4",
    value: StarFilterType.Four,
  },
  {
    name: "3",
    value: StarFilterType.Three,
  },
];

export const TypeFilterList = [
  {
    name: "2024",
    value: CharacterPhaseType.Phase1,
  },
  {
    name: "2025",
    value: CharacterPhaseType.Phase2,
  },
];

export const CASTLE_DATA = {
  tayQuangThanh: {
    name: CastleName.TayQuangThanh,
    label: "Tây Quang Thành",
    description:
      'Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận "Tây Quang Phản Kích." Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng "thành bất khả xâm phạm" lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.',
    image: "tay-quang-thanh.svg",
  },
  hoaPhuongThanh: {
    name: CastleName.HoaPhuongThanh,
    label: "Hỏa Phượng Thành",
    description:
      'Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.',
    image: "hoa-phuong-thanh.svg",
  },
  thanLongThanh: {
    name: CastleName.ThanLongThanh,
    label: "Thần Long Thành",
    description:
      "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
    image: "than-long-thanh.svg",
  },
  leHoaThanh: {
    name: CastleName.LeHoaThanh,
    label: "Lê Hoa Thành",
    description:
      "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
    image: "le-hoa-thanh.svg",
  },
};

export const LEGION_DATA = {
  boBinh: {
    label: "Bộ binh",
    image: "bo-binh.png",
  },
  canQuet: {
    label: "Càn quét",
    image: "can-quet.png",
  },
  congThanh: {
    label: "Công thành",
    image: "cong-thanh.png",
  },
  daTai: {
    label: "Đa tài",
    image: "da-tai.png",
  },
  hoTro: {
    label: "Hỗ trợ",
    image: "ho-tro.png",
  },
  hoaLuc: {
    label: "Hỏa Lực",
    image: "hoa-luc.png",
  },
  kyNang: {
    label: "Kỹ Năng",
    image: "ky-nang.png",
  },
  phongThu: {
    label: "Phòng Thủ",
    image: "phong-thu.png",
  },
  thanhTri: {
    label: "Thành Trì",
    image: "thanh-tri.png",
  },
  thuThap: {
    label: "Thu Thập",
    image: "thu-thap.png",
  },
  yeuCau: {
    label: "Yêu Cầu",
    image: "yeu-cau.png",
  },
  cungThu: {
    label: "Cung thủ",
    image: "cung-thu.png",
  },
};

export const PHASE_1_CHARACTER_LIST = [
  {
    id: "1",
    phase: CharacterPhaseType.Phase1,
    name: "Trần Quốc Toản",
    level: 3,
    biography: "Chiêu Văn Vương",
    model: "tran-quoc-toan.png",
    skills: [],
    legion: [],
    castle: undefined,
    quantity: 0,
  },
  {
    id: "2",
    phase: CharacterPhaseType.Phase1,
    name: "Trần Khánh Dư",
    level: 4,
    biography: "Nhân Huệ Vương Thiên Tử Nghĩa Nam",
    model: "tran-khanh-du.png",
    skills: [],
    legion: [],
    castle: undefined,
    quantity: 0,
  },
  {
    id: "3",
    phase: CharacterPhaseType.Phase1,
    name: "Công Chúa An Tư",
    level: 4,
    biography: "Thánh Tông Quí Muội",
    model: "cong-chua-an-tu.png",
    skills: [],
    legion: [],
    castle: undefined,
    quantity: 0,
  },
  {
    id: "4",
    phase: CharacterPhaseType.Phase1,
    name: "Phạm Ngũ Lão",
    level: 4,
    biography: "Vị tướng vĩ đại nhất trong lịch sử quân sự phong kiến Việt Nam",
    model: "pham-ngu-lao.png",
    skills: [],
    legion: [],
    castle: undefined,
    quantity: 0,
  },
  {
    id: "5",
    phase: CharacterPhaseType.Phase1,
    name: "Trần Thị Dung",
    level: 3,
    biography: "Linh Từ Quốc Mẫu",
    model: "tran-thi-dung.png",
    skills: [],
    legion: [],
    castle: undefined,
    quantity: 0,
  },
];

export const PHASE_2_CHARACTER_LIST = [
  {
    id: "6",
    phase: CharacterPhaseType.Phase2,
    name: "Ngô Lực",
    level: 5,
    biography:
      "Có một truyền thuyết về đứa trẻ sinh ra trong ngọn lửa, trên tay cầm một sợi lông phượng dài lộng lẫy, sau này lớn lên sẽ trở thành một nhân vật vĩ đại cứu vớt người dân khỏi địa ngục lửa. Thế nhưng, lời sấm này chỉ mang lại cho đứa trẻ toàn sự bất hạnh. Khi thành chủ Hỏa Phượng Thành nghe được tin này đã cho rằng đứa trẻ sinh ra để thay thế mình, ông ta đã tìm giết hết những đứa nhỏ dưới 1 tuổi trong thành Hỏa Phượng. Ngô Lực, đứa trẻ trong truyền thuyết được mẹ mình giấu đi, lén mang ra khỏi thành, lang bạt lớn lên trong sa mạc khô cằn và bị tôi luyện suốt mười tám năm bởi cái nóng của dung nham trong khu mỏ pha lê. Tâm tư trong suốt, tính tình lương thiện, trời sinh thần lực, sinh mệnh bất diệt. Ngô Lực với trái tim nhân ái đã hi sinh thân mình cứu những người thợ mỏ thoát khỏi một vụ sập hầm diện rộng, sau đó thức tỉnh huyết mạch phượng hoàng, đạt được năng lượng sinh mệnh vô hạn và trí tuệ thần minh. Về sau, Ngô Lực trở lại Hỏa Phượng Thành. Chàng thanh trừng u nhọt, giải quyết khó khăn, trừng phạt tội ác của thành chủ và trở thành người lãnh đạo tối cao của Hỏa Phượng Thành, đúng như lời sấm truyền từng nói.",
    model: "ngo-luc.png",
    skills: [
      {
        label: "Vua sấm sét",
        description:
          "Kỹ năng chủ động, Cần có nộ khí: 1000, Chữa lành các đơn vị bị thương nhẹ trong đội của Ngô Lực (hiệu lực đồi máu 600), đồng thời trong khu vực hình quạt đi 10% và 5% trong 2 giây.",
        image: "ngo-luc/1.png",
      },
      {
        label: "Thiêu đối sinh mệnh",
        description:
          "Kỹ năng bị động. Tăng mức giảm sát thương nhận vào thêm 5% và sát thương phản công thêm 4%.",
        image: "ngo-luc/2.png",
      },
      {
        label: "Khiên dung nham",
        description: "Kỹ năng bị động. Tăng ATK và DEF của bộ binh thêm 5%.",
        image: "ngo-luc/3.png",
      },
      {
        label: "Khéo tay hay làm",
        description: "Tăng khả năng hồi máu của đội lên 10%.",
        image: "ngo-luc/4.png",
      },
      {
        label: "Kẻ báo thù",
        description:
          "Giảm 5% thiệt hại nhận được và tăng 2% thiệt hại bộ binh đối với các đơn vị kỵ binh, đồng thời giảm 50% SPD di chuyển mục tiêu trong 5 giây sau mỗi 10 giây.",
        image: "ngo-luc/5.png",
      },
    ],
    legion: [LEGION_DATA.boBinh, LEGION_DATA.thanhTri, LEGION_DATA.phongThu],
    castle: CASTLE_DATA.hoaPhuongThanh,
    quantity: 0,
  },
  {
    id: "7",
    phase: CharacterPhaseType.Phase2,
    name: "Trần Nghĩa Lộ",
    level: 5,
    biography:
      "Trần Nghĩa Lộ cao to vạm vỡ, sức mạnh bạt sơn cửu đỉnh, giọng nói ồm ồm như sấm rền, cánh tay to như gốc cây thô. Thời thơ ấu bất hạnh, mồ côi từ nhỏ, Trần Nghĩa Lộ phải một mình làm việc quần quật từ sáng đến tối. Sau khi bị phát hiện là có thần lực, chàng được đón nhận nhiều hơn, cuộc sống cũng khấm khá hơn. Tuổi trẻ nông nổi, do mâu thuẫn với trai trẻ trong làng, Trần Nghĩa Lộ bị thổ phỉ mê hoặc, trở thành cướp đường. Sức mạnh của chàng khiến băng cướp này trở nên nổi danh, còn chiếm một ngọn núi trong khu vực, tự xưng Sơn Thần Bang. Sau này thần bình từ Thần Long Thành chủ phái đến tiêu diệt thổ phỉ, thấy Trần Nghĩa Lộ sức mạnh kinh người, còn giữ được bản tâm lương thiện, liền đưa chàng về chủ thành, giao cho lão binh nuôi dạy. Trần Nghĩa Lộ nhập ngũ muộn khi đã quá hai tư tuổi, nhưng nhờ tính tình hào sảng, thần lực trời sinh, ông nhanh chóng trưởng thành, hòa nhập, trở thành một vị tướng quân vĩ đại bảo hộ cho con dân Thần Long Thành.",
    model: "tran-nghia-lo.png",
    skills: [
      {
        label: "Bài sơn đảo hải",
        description:
          "Kỹ năng chủ động. Cần có nộ khí: 1000, Mỗi đòn tấn công trong 3 giây tiếp theo có 80% cơ hội gây thêm DMG (Hiệu lực DMG 400) cho mục tiêu.",
        image: "tran-nghia-lo/1.png",
      },
      {
        label: "Hung thần chi hồn",
        description:
          "Kỹ năng bị động. Các đòn tấn công cơ bản có 10% cơ hội chữa lành một phần đơn vị bị thương nhẹ (Hiệu lực hồi máu 500). Chỉ có thể kích hoạt 5 giây một lần.",
        image: "tran-nghia-lo/2.png",
      },
      {
        label: "Thần Lực trời sinh",
        description:
          "Kỹ năng bị động. Khi tấn công một thành trì, tăng tất cả thiệt hại gây ra thêm 2%.",
        image: "tran-nghia-lo/3.png",
      },
      {
        label: "Vua Núi",
        description: "Kỹ năng bị động. Tăng quy mô đội hình thêm 3%.",
        image: "tran-nghia-lo/4.png",
      },
      {
        label: "Hổ Gầm",
        description:
          "Nâng cần kỹ năng: tàn bạo. Cần có nộ khí: 1000. Chưa thức tỉnh: Mỗi đòn tấn công trong 3 giây tiếp theo có 80% cơ hội gây thêm DMG (Hiệu lực DMG 800) cho mục tiêu. Đã thức tỉnh: Mỗi đòn tấn công trong 3 giây tiếp theo có 100% cơ hội gây thêm DMG cho mục tiêu.",
        image: "tran-nghia-lo/5.png",
      },
    ],
    legion: [LEGION_DATA.yeuCau, LEGION_DATA.congThanh, LEGION_DATA.kyNang],
    castle: CASTLE_DATA.thanLongThanh,
    quantity: 0,
  },
  {
    id: "8",
    phase: CharacterPhaseType.Phase2,
    name: "Trần Ngọc Lan",
    level: 5,
    biography:
      "Trần Ngọc Lan sinh ra trong một gia đình nho sĩ ở vùng núi cao thuộc địa phận Thần Long thành, nơi đây lúc bấy giờ chịu cảnh áp bức dưới sự đô hộ của quân bạo loạn. Phải mất nhiều năm sau quân đội Thành Long mới dành được quyền kiểm soát hoàn toàn khu vực này. Từ nhỏ, Ngọc Lan đã được cha dạy chữ nghĩa và võ nghệ, đặc biệt là tài bắn cung. Với đôi mắt tinh tường, nàng sớm trở thành cung thủ xuất sắc, có thể bắn hạ mục tiêu từ khoảng cách rất xa. Nàng có thể bắn trúng đích từ khoảng cách xa mà không cần nhìn thấy rõ mục tiêu, chỉ dựa vào âm thanh và chuyển động trong gió. Khi quan đô hộ ép nàng làm thiếp và bóc lột dân làng, Ngọc Lan căm phẫn, rời quê, chiêu mộ nghĩa quân ở vùng lân cận và đề xuất sự giúp đỡ của quân đội Thành Long. Với chiến thuật phục kích và tài bắn cung, nàng cùng đội quân “Thần Tiễn” đã đánh bại quân bạo loạn, bảo vệ dân làng. Sau đó, Ngọc Lan gia nhập quân đội của Thành Long, được giao trọng trách chỉ huy và lập nhiều chiến công vang dội.",
    model: "tran-ngoc-lan.png",
    skills: [
      {
        label: "Mũi Tên Bạc",
        description:
          "Kỹ năng chủ động. Cần có nội khí: 1000. Gây DMG cho tối đa 5 mục tiêu trong khu vực hình quạt (Hiệu lực DMG 400) và giảm ATK, DEF và HP cỉa chúng xuống 10% trong 2 giây.",
        image: "tran-ngoc-lan/1.png",
      },
      {
        label: "Chăm Chú",
        description:
          "Kỹ năng bị động. Giảm DMG phản công nhận được thêm 5% và các đòn tấn công có 10% cơ hội giảm SPD di chuyển của kỵ binh xuống 20% và SPD di chuyển của các đơn vị khác xuống 10% trong 3 giây.",
        image: "tran-ngoc-lan/2.png",
      },
      {
        label: "Tinh Anh",
        description:
          "Kỹ năng bị động. Đội gây thêm 5% thiệt hại cho phe nổi dậy và các đơn vị trung lập. Đồng thời tăng mức tăng EXP cho tất cả tướng lĩnh trong đội quân thêm 5%.",
        image: "tran-ngoc-lan/3.png",
      },
      {
        label: "Xạ Thần",
        description:
          "Kỹ năng bị động. Khi tướng lĩnh này dẫn đầu một cuộc tấn công tập hợp, hãy tăng quy mô đội tập hợp lên 2%. Đồng thời tăng tất cả DMG gây thêm 5% nếu đội quân bao gồm 3 loại đơn vị trở lên.",
        image: "tran-ngoc-lan/4.png",
      },
      {
        label: "Nữ Trung Hào Kiệt",
        description: "Kỹ năng bị động. Tăng 200 nộ sau khi sử dụng kỹ năng.",
        image: "tran-ngoc-lan/5.png",
      },
    ],
    legion: [LEGION_DATA.yeuCau, LEGION_DATA.canQuet, LEGION_DATA.hoTro],
    castle: CASTLE_DATA.thanLongThanh,
  },
  {
    id: "9",
    phase: CharacterPhaseType.Phase2,
    name: "Lê Hoàng Dung",
    level: 5,
    biography:
      "Lê Hoàng Dung là một nữ tướng nổi danh vùng đất phía Bắc Lê hoa Thành, con gái của một gia đình quý tộc. Trong thời kì loạn lạc, khi đất nước thống nhất xưa tan rã, gia đình bà bị tàn sát, bà phải rời bỏ quê hương để đi lánh nạn. Hoàng Dung, vốn được cha dạy dỗ về chiến thuật và võ nghệ, đã thề rằng sẽ quyết tâm trả thù cho gia tộc. Cùng với em gái, bà đứng lên khởi nghĩa, lãnh đạo dân chúng chiến đấu chống lại ách thống trị của quân phản loạn ngày đó. Đội quân mà Lê Hoàng Dung lãnh đạo ngày đó, về sau đã ngày càng hùng mạnh, thành công giải phóng một vùng đất rộng lớn. Về sau vùng đất đó được đặt tên là Lê Hoa Thành. Bà được ghi nhận công lao là một trong những người thành lập nên Lê Hoa Thành. Được người dân Lê Hoa tôn kính, biết ơn.",
    model: "le-hoang-dung.png",
    skills: [
      {
        label: "Kiếm Vũ",
        description:
          "Kỹ năng chủ động. Cần có nộ khí: 1000. Chữa lành một phần đơn vị bị thương nhẹ ( Hiệu lực chữa lành 150) cho bản thân và các Đội đồng minh gần đó (tối đa 5 đơn vị), đồng thời tăng DEF của mục tiêu bị ảnh hưởng lên 5% trong 2 giây.",
        image: "le-hoang-dung/1.png",
      },
      {
        label: "Thiểm Kích",
        description:
          "Kỹ năng bị động. Tăng SPD thu thập quặng sắt thêm 5% và SPD thu thập lúa, gỗ và vàng thêm 3%.",
        image: "le-hoang-dung/2.png",
      },
      {
        label: "Can Đảm",
        description: "Kỹ năng bị động. Tăng tải đội hình thêm 10%",
        image: "le-hoang-dung/3.png",
      },
      {
        label: "Uyển Chuyển",
        description:
          "Kỹ năng bị động. Khi thu thập tài nguyên trên bản đồ, tăng ATK của vũ khí công thành thêm 10% và DEF thêm 10%.",
        image: "le-hoang-dung/4.png",
      },
      {
        label: "Chuyển Bại Thành Thắng",
        description:
          "Kỹ năng bị động. Tăng tài nguyên thu được thêm 10% sau khi thu thập.",
        image: "le-hoang-dung/5.png",
      },
    ],
    legion: [LEGION_DATA.daTai, LEGION_DATA.thuThap, LEGION_DATA.hoTro],
    castle: CASTLE_DATA.leHoaThanh,
    quantity: 0,
  },
  {
    id: "10",
    phase: CharacterPhaseType.Phase2,
    name: "Lê Hoàng Sĩ",
    level: 5,
    biography:
      "Lê Hoàng Sĩ là một chiến lược gia lỗi lạc, được mệnh danh là 'Trí não của Tây Quang Thành.' Với vóc dáng thư sinh, ánh mắt sắc bén và quạt lông luôn cầm trong tay, ông là người mang lại những chiến thắng lừng lẫy nhờ trí tuệ và tài thao lược. Xuất thân từ một học viện quân sự danh giá, Lê Hoàng Sĩ sớm bộc lộ tài năng xuất chúng trong việc dự đoán bước đi của đối thủ và lập mưu phản kích. Một trong những chiến công vang dội nhất của ông là trận Bình Giang, nơi ông bày binh bố trận khiến quân địch tự rơi vào vòng vây mà không mất một binh sĩ nào. Lê Hoàng Sĩ không chỉ là bậc thầy chiến thuật mà còn là biểu tượng của sự bình tĩnh và mưu trí, người luôn kiểm soát chiến trường chỉ bằng ngòi bút và cái đầu sắc bén.",
    model: "le-hoang-si.png",
    skills: [
      {
        label: "Thần long chi tử",
        description:
          "Kỹ năng chủ động. Cần có nộ khí: 1000. Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 600) và giảm nộ khí của họ xuống 50",
        image: "le-hoang-si/1.png",
      },
      {
        label: "Mưu Lược",
        description:
          "Kỹ năng bị động. Tăng SPD thu thập vàng thêm 5% và SPD thu thập lúa, gỗ và quặng sắt thêm 3%.",
        image: "le-hoang-si/2.png",
      },
      {
        label: "Thiên Tài",
        description:
          "Kỹ năng bị động. Khi thu thập tài nguyên trên bản đồ, tăng DEF và HP của vũ khí công thành thêm 10%.",
        image: "le-hoang-si/3.png",
      },
      {
        label: "Thần Toán",
        description:
          "Kỹ năng bị động. Khi đội quân chỉ bao gồm các đơn vị vũ khí công thành, các đòn tấn công cơ bản có 10% cơ hội gây thêm DMG (Hiệu lực DMG 500).",
        image: "le-hoang-si/4.png",
      },
      {
        label: "Nhìn Xa Trông Rộng",
        description:
          "Kỹ năng bị động. Tăng tài nguyên thu được thêm 10% sau khi thu thập",
        image: "le-hoang-si/5.png",
      },
    ],
    legion: [LEGION_DATA.daTai, LEGION_DATA.hoaLuc, LEGION_DATA.thuThap],
    castle: CASTLE_DATA.tayQuangThanh,
    quantity: 0,
  },
  {
    id: "11",
    phase: CharacterPhaseType.Phase2,
    name: "Trần Linh Chi",
    level: 4,
    biography:
      "Trần Linh Chi là con gái của một dòng dõi quý tộc nổi tiếng, nổi bật với vẻ đẹp xinh đẹp, trí tuệ sắc sảo và đặc biệt rất giỏi cung thủ. Khi trưởng thành, nàng được gả cho một vị tướng quân nổi tiếng, một người mà nàng hết lòng yêu thương. Mối tình của họ đẹp như mơ, và nàng tin rằng tình yêu giữa họ sẽ bảo vệ vững chắc đất nước và gia đình. Tuy nhiên, trong một lần vô tình phát hiện ra những lá thư bí mật của chồng gửi cho kẻ thù, nàng chợt nhận ra rằng chồng mình đang âm mưu phản bội Hỏa Phượng Thành, cấu kết với quân xâm lược để phá hoại từ bên trong. Quá đau đớn trước sự phản bội này, nàng không thể để sự yên lặng khiến mọi thứ tan vỡ. Trần Linh Chi quyết định thông báo cho các tướng lĩnh của đất nước về âm mưu của chồng, ngăn chặn kịp thời cuộc xâm lược. Bằng một cuộc phản kháng mạnh mẽ, Trần Linh Chi đã đưa Hỏa Phượng Thành khỏi sự diệt vong, đồng thời bảo vệ danh dự của bản thân và gia đình. Có giai thoại kể rằng, trong ngục từ tối tăm, do quá căm hận chồng bà đã dùng nỏ xử tử người chồng phản bội mình và Hỏa Phượng thành. Tuy nhiên tính xác thực của câu chuyện không được kiểm chứng. Về sau nàng cùng với các con của mình lui về quê sống những ngày tháng bình yên còn lại.",
    model: "tran-linh-chi.png",
    skills: [
      {
        label: "Chấm Dứt Đàm Phán",
        description:
          "Kỹ năng chủ động. Cần có nộ khí: 1000. Loại bỏ tất cả các trạng thái tiêu cực và hiệu ứng điều khiển. Đồng thời gây thiệt hại lớn cho tối đa 3 mục tiêu trong khi vực hình quạt (Hiệu lực DMG 150) và ở lượt tiếp theo, gây thêm DMG mỗi  giây cho cùng mục tiêu (Hiệu lực DMG 100) trong 2 giây.",
        image: "tran-linh-chi/1.png",
      },
      {
        label: "Phản Công Hiệu Quả",
        description:
          "Kỹ năng bị động. Khi được triển khai với tư cách tướng lĩnh phòng thủ, DMG đội phản công của đội phòng thủ sẽ tăng thêm 1%.",
        image: "tran-linh-chi/2.png",
      },
      {
        label: "Huyết Tiễn Thuật",
        description: "Kỹ năng bị động. Tăng ATK thêm 4% và DEF thêm 4%.",
        image: "tran-linh-chi/3.png",
      },
      {
        label: "Tiến Công Dồn Dập",
        description:
          "Các đòn tấn công cơ bản có 10% cơ hội gây thêm DMG mỗi giây cho mục tiêu (Hiệu lực DMG 150) trong 2 giây. ",
        image: "tran-linh-chi/4.png",
      },
      {
        label: "Hỏa Phụng Thần Cung Giám",
        description: "Tăng ATK và DEF thêm 15%.",
        image: "tran-linh-chi/5.png",
      },
    ],
    legion: [LEGION_DATA.cungThu, LEGION_DATA.thanhTri, LEGION_DATA.kyNang],
    castle: CASTLE_DATA.hoaPhuongThanh,
    quantity: 0,
  },
  {
    id: "12",
    phase: CharacterPhaseType.Phase2,
    name: "Hồ Quý Nhân",
    level: 4,
    biography:
      "Hồ Quý Nhân là một danh tướng lẫy lừng, nổi danh trong thời kỳ đầy biến động của Thần Long Thành. Sinh ra trong một gia đình quyền quý, nhưng chứng kiến cảnh loạn lạc triền miên, ông sớm bộc lộ tài năng quân sự xuất chúng và ý chí mạnh mẽ bảo vệ quê hương. Với trí tuệ sắc bén và sự kiên định, Hồ Quý Nhân đã trở thành nhân vật không thể thiếu trong công cuộc ổn định và củng cố triều chính. Trong thời kỳ nội bộ triều đình chia rẽ, Hồ Quý Nhân nhận lệnh dẹp loạn các thế lực phản nghịch. Bằng chiến lược 'dụ hòa diệt loạn,' ông không chỉ sử dụng sức mạnh quân sự mà còn khéo léo kết hợp ngoại giao, khiến nhiều lãnh chúa khuất phục mà không cần chiến tranh. Câu chuyện nổi bật nhất về ông là khi một thế lực phản loạn lớn uy hiếp kinh thành, Hồ Quý Nhân đã tiến hành kế hoạch táo bạo: thâm nhập vào lãnh địa địch, dùng tài hùng biện thuyết phục và tạo sự chia rẽ, khiến địch tự tan rã mà quân đội Thần Long không cần giao tranh.",
    model: "ho-quy-nhan.png",
    skills: [
      {
        label: "Hành Quyết Công Khai",
        description:
          "Kỹ năng chủ động. Cần có nội khí: 1000. Gây thiệt hại lớn cho một mục tiêu( Hiệu lực DMG 300) và giảm DEF của mục tiêu đó xuống 10% trong 2 giây.",
        image: "ho-quy-nhan/1.png",
      },
      {
        label: "Vệ Long Thuẫn",
        description:
          "Kỹ năng bị động. Khi được triển khai với tư cách Tướng lĩnh phòng thủ, DEF của đội phòng thủ sẽ tăng thêm 1%.",
        image: "ho-quy-nhan/2.png",
      },
      {
        label: "Hành Quân Vạn Dặm",
        description:
          "Kỹ năng bị động. Tăng ATK của bộ binh thêm 4% và DEF thêm 4%.",
        image: "ho-quy-nhan/3.png",
      },
      {
        label: "Trả Đòn",
        description:
          "Kỹ năng bị động. Khi bị tấn công, có 10% cơ hội tăng thiệt hại gây ra thêm 20% ở lượt sau.",
        image: "ho-quy-nhan/4.png",
      },
      {
        label: "Bản Lĩnh Thiên Tài",
        description: "Kỹ năng bị động. Tăng ATK và DEF của bộ binh thêm 15%.",
        image: "ho-quy-nhan/5.png",
      },
    ],
    legion: [LEGION_DATA.boBinh, LEGION_DATA.thanhTri, LEGION_DATA.hoaLuc],
    castle: CASTLE_DATA.thanLongThanh,
    quantity: 0,
  },
  {
    id: "13",
    phase: CharacterPhaseType.Phase2,
    name: "Lê Quang Khải",
    level: 4,
    biography:
      'Lê Quang Khải được nhắc đến với cái tên "Hỏa Phượng Thần Tướng" là tướng lĩnh quân đội của Hỏa Phượng Thành, đảm nhiệm vai trò chỉ huy các cuộc tấn công và phòng thủ, đồng thời là người gìn giữ ngọn lửa biểu tượng của thành. Lê Quang Khải là một con người nhiệt huyết, táo bạo nhưng cũng đầy sâu sắc. Ông có tư duy chiến lược sắc bén, luôn tiên phong trong mọi cuộc chiến và khích lệ tinh thần binh sĩ bằng sự quả cảm của mình. Tuy nhiên Lê Quang Khải là một người có tính khí nóng nảy. Dưới thời cai trị của thành chủ đời thứ 5 của Hỏa Phượng Thành, do bất đồng quan điểm với thành chủ, và bất mãn với nhiều chính sách. Ông đã liên kết với một số quan chức, lãnh đạo một toán quân nhằm âm mưu lật đổ thành chủ. Tuy nhiên cuộc khởi nghĩa đã không thành công, ông và những người liên quan đã bị sử trảm vào tội phản quốc.',
    model: "le-quang-khai.png",
    skills: [
      {
        label: "Hỏa Long Trảm",
        description:
          "Kỹ năng chủ động. Cần có nộ khí: 1000. Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 400)",
        image: "le-quang-khai/1.png",
      },
      {
        label: "Phượng Hoàng Bạo Phát",
        description:
          "Kỹ năng bị động. Khi tấn công một thành trì trong hơn 30 giây, tăng ATK của đội thêm 5% trong 120 giây.",
        image: "le-quang-khai/2.png",
      },
      {
        label: "Hỏa Phụng Lưu Nghi",
        description:
          "Kỹ năng bị động. Khi tướng lĩnh này sử dụng kỹ năng chủ động, sẽ gây thêm DMG có mục tiêu ở lượt sau (Hiệu lực DMG 150).",
        image: "le-quang-khai/3.png",
      },
      {
        label: "Bất Diệt Phượng Hoàng",
        description: "Kỹ năng bị động. Tăng quy mô đội hình thêm 2%.",
        image: "le-quang-khai/4.png",
      },
      {
        label: "Thần Phụng Quy Nhất",
        description:
          "Nâng cấp kỹ năng: Thánh kiếm. Cần có nộ khí 1000. Chưa thức tỉnh: Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 850). Đã thức tỉnh: Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 1.100).",
        image: "le-quang-khai/5.png",
      },
    ],
    legion: [LEGION_DATA.yeuCau, LEGION_DATA.congThanh, LEGION_DATA.kyNang],
    castle: CASTLE_DATA.hoaPhuongThanh,
    quantity: 0,
  },
  {
    id: "14",
    phase: CharacterPhaseType.Phase2,
    name: "Lý Minh Uy",
    level: 4,
    biography:
      'Lý Minh Uy được biết đến bởi danh xưng "Kiếm Hoa Bất Bại". Từ nhỏ ông đã có sức khỏe hơn người, thành thạo kiếm thuật từ nhỏ. Tương truyền trong một lần đi vào rừng săn bắt, ông đã giết chết một đôi báo hoa khi chỉ mới tuổi niên thiếu. Khi trưởng thành, ông thành công thi tuyển vào cấm vệ quân và rất được tín nhiệm. Tính cách của ông hòa quyện giữa sự mạnh mẽ quyết đoán và lòng yêu thương chân thành, khiến cả binh lính lẫn dân thường đều hết mực kính trọng. Lý Minh Uy là bậc thầy song kiếm thuật, sở hữu chiêu thức "Kiếm Hoa Chấn Vũ," một kỹ năng huyền thoại kết hợp sự tinh tế của kiếm pháp và sức mạnh dữ dội. Ngoài ra, ông còn là người có tài ngoại giao, thường dùng lý lẽ và sự khéo léo để giảm thiểu chiến tranh và bảo toàn lực lượng. Trong trận "Bạch Lê Phản Kích," khi Lê Hoa Thành bị bao vây bởi một đội quân đông gấp ba lần, Lý Minh Uy đã triển khai một kế hoạch phòng thủ vững chắc, đồng thời chỉ huy đội kỵ binh thực hiện đòn phản công bất ngờ từ cánh trái. Với chiêu "Kiếm Hoa Chấn Vũ," ông dẫn đầu đội quân xông vào trung tâm doanh trại địch, phá hủy toàn bộ hệ thống hậu cần và buộc quân địch phải tháo chạy trong hỗn loạn. Biệt danh "Kiếm Hoa Bất Bại" không chỉ thể hiện kỹ năng chiến đấu siêu phàm của Lý Minh Uy mà còn khắc họa tinh thần bất khuất, sự kiên cường và lòng nhân từ của một vị tướng luôn bảo vệ quê hương và dân tộc.',
    model: "ly-minh-uy.png",
    skills: [
      {
        label: "Kiếm Hoa Đảo Hải",
        description:
          "Kỹ năng chủ động. Cần có nội khí: 1000. Gây thiệt hại lớn cho mục tiêu (Hiệu lực DMG 150) và chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành 600).",
        image: "ly-minh-uy/1.png",
      },
      {
        label: "Nhất Kiếm Nhất Hoa",
        description:
          "Kỹ năng bị động. Đội gây thêm 5% thiệt hại cho phe nổi dậy và các quân trung lập.",
        image: "ly-minh-uy/2.png",
      },
      {
        label: "Chia Sẻ Chiến Công",
        description:
          "Kỹ năng bị động. Tăng mức tăng EXP cho tất cả tướng lĩnh trong đội quân thêm 10%.",
        image: "ly-minh-uy/3.png",
      },
      {
        label: "Hoa Khai",
        description:
          "Kỹ năng bị động. Khi ra khỏi trận chiến, chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành 500).",
        image: "ly-minh-uy/4.png",
      },
      {
        label: "Kiếm Hoa Chấn Vũ",
        description:
          "Nâng cấp kỹ năng: Sức sống. Chưa thức tỉnh: Khi ra khỏi trận chiến, chữa lành một phần đơn vị bị thương nhẹ (Hiệu lực chữa lành 1000). Đã thức tỉnh: Khi ra khỏi trận chiến, chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành 2.000).",
        image: "ly-minh-uy/5.png",
      },
    ],
    legion: [LEGION_DATA.daTai, LEGION_DATA.canQuet, LEGION_DATA.hoTro],
    castle: CASTLE_DATA.leHoaThanh,
    quantity: 0,
  },
  {
    id: "15",
    phase: CharacterPhaseType.Phase2,
    name: "Lý An Tư",
    level: 4,
    biography:
      "Trong thời kì loạn lạc, khi Tây Quang Thành bị quân nghịch phản nổi dậy đánh phá. Lý An Tư - con gái của thành chủ Tây Quang Thành, nổi tiếng với vẻ đẹp tinh khôi và trí tuệ sắc sảo đã đồng ý với đề nghị của cha mình là dâng công chúa An Tư cho người đứng đầu quân phản nghịch nhằm làm chậm bước tiến quân. Trái tim nàng quặn đau khi phải rời xa quê hương, nhưng nàng chấp nhận số phận, biết rằng sự hi sinh của mình có thể đem lại cơ hội cho đất nước. Bằng trí tuệ và sự khéo léo, An Tư làm say mê kẻ thù, kéo dài thời gian để quân dân Tây Quang củng cố lực lượng. Cuối cùng, khi kế sách thành công, An Tư tự vẫn, giữ trọn lòng trung trinh với quê hương Tây Quang. Nàng được người dân Tây Quang lập đền thờ và tôn kính như một vị anh hùng của Tây Quang Thành.",
    model: "ly-an-tu.png",
    skills: [
      {
        label: "Tây Quang Nữ Thục",
        description:
          "Kỹ năng chủ động. Cần có nội khí: 1000. Tăng HP bộ binh của bản thân và đồng minh thêm 10%, Thủ kỵ binh thêm 10%. ATK của cung thủ thêm 10% và cung cấp thêm 15 nội khí mỗi giây trong 2 giây.",
        image: "ly-an-tu/1.png",
      },
      {
        label: "Mỹ Nhân Quốc",
        description:
          "Kỹ năng bị động. Tăng SPD thu thập đội thêm 5% và tải đội thêm 5%.",
        image: "ly-an-tu/2.png",
      },
      {
        label: "Quang Ảnh Vệ Nữ",
        description:
          "Kỹ năng bị động. Các đòn tấn công cơ bản có 10% cơ hội chữa lành một phần đơn vị bị thương nhẹ (Hiệu lực hồi máu 150). Chỉ có thể kích hoạt 5 giây một lần.",
        image: "ly-an-tu/3.png",
      },
      {
        label: "Thần Nữ",
        description:
          "Kỹ năng bị động. Các đòn tấn công cơ bản gây thêm 10% thiệt hại.",
        image: "ly-an-tu/4.png",
      },
      {
        label: "Vì đại nghĩa",
        description:
          "Nâng cấp kỹ năng: Vẻ đẹp hoàn hỏa. Chưa thức tình: Tăng HP bộ binh của bản thân và đồng minh thêm 30%, thủ kỵ binh thêm 30%, ATK của cung thủ thêm 30% và cấp thêm 40 nội khí mỗi giây trong 2 giây. Đã thức tỉnh: Tăng HP cho bộ binh của bản thân và đồng minh thêm 30%, DEF của kỵ binh thêm 30% và ATK của cung thủ thêm 30%, đồng thời cấp thêm 50 Rage mỗi giây trong 4 giây.",
        image: "ly-an-tu/5.png",
      },
    ],
    legion: [LEGION_DATA.daTai, LEGION_DATA.thuThap, LEGION_DATA.hoTro],
    castle: CASTLE_DATA.tayQuangThanh,
    quantity: 0,
  },
  {
    id: "16",
    phase: CharacterPhaseType.Phase2,
    name: "Lý Phượng",
    level: 3,
    biography:
      "Lý Phượng, con gái của một gia đình trí thức lưu vong từ Hỏa Phượng Thành, lớn lên tại Lê Hoa Thành trong thời kỳ loạn lạc. Từ nhỏ, bà đã bộc lộ sự thông minh, quả cảm, và tài năng võ nghệ vượt trội. Khi trưởng thành, bà gặp Tổng Binh Lê Hoa Thành trong một dịp tình cờ và gây ấn tượng mạnh mẽ với ông bằng sự am hiểu binh pháp và lòng yêu nước cháy bỏng. Lý Phượng trở thành một trong những quân sư thân cận nhất của Tổng Binh, cùng ông lãnh đạo quân đội trong các trận chiến quan trọng bảo vệ Lê Hoa Thành khỏi quân xâm lược phương Bắc. Bà nổi danh với những chiến lược tài tình, như trận phục kích tại phía Nam Lê Hoa thành, nơi bà chỉ huy quân mai phục khiến đội quân địch hùng mạnh hoàn toàn tan rã. Không chỉ là một chiến lược gia kiệt xuất, Lý Phượng còn hết lòng vì nghĩa lớn, coi trọng sự sống của binh sĩ và dân chúng. Bà luôn sát cánh cùng Tổng Binh, không ngừng cống hiến để giữ vững hòa bình cho thành trì. Người đời gọi bà là 'Phượng Hoàng Quân Sách,' biểu tượng cho trí tuệ và lòng trung nghĩa bất diệt.",
    model: "ly-phuong.png",
    skills: [
      {
        label: "Hỏa Phượng Liệt Sát",
        description:
          "Kỹ năng chủ động. Yêu cầu thịnh nộ: 1000. Gây DMG cho một mục tiêu (Hiệu lực DMG 50) và ở lượt tiếp theo, gây thêm DMG mỗi giây cho cùng một mục tiêu (Hiệu lực DMG 50) trong 3 giây.",
        image: "ly-phuong/1.png",
      },
      {
        label: "Thạch Điền Cơ",
        description:
          "Kỹ năng bị động. Tăng SPD thu thập gỗ thêm 3% và SPD thu thập Quặng sắt và Lúa thêm 2%",
        image: "ly-phuong/2.png",
      },
      {
        label: "Phượng Lôi Trấn Định",
        description: "Kỹ năng bị động. Tăng sức chứa quân đội thêm 5%",
        image: "ly-phuong/3.png",
      },
      {
        label: "Phượng Hoàng Quân Sách",
        description: "Kỹ năng bị động. Nhận thêm tài nguyên 2% khi thu thập.",
        image: "ly-phuong/4.png",
      },
    ],
    legion: [LEGION_DATA.daTai, LEGION_DATA.kyNang, LEGION_DATA.thuThap],
    castle: CASTLE_DATA.leHoaThanh,
    quantity: 0,
  },
];

export const CURRENT_CHARACTER_LIST = PHASE_2_CHARACTER_LIST;
export const NFT_CHARACTER_LIST = PHASE_1_CHARACTER_LIST;
export const ALL_CHARACTER_LIST = [
  ...PHASE_1_CHARACTER_LIST,
  ...PHASE_2_CHARACTER_LIST,
];
