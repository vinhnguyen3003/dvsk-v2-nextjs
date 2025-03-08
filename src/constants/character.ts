/* eslint-disable max-lines */
import { StarFilterType } from "@/types/character";

export const StarFilterList = [
  {
    name: "Tất cả",
    value: StarFilterType.All,
  },
  {
    name: "5 sao",
    value: StarFilterType.Five,
  },
  {
    name: "4 sao",
    value: StarFilterType.Four,
  },
  {
    name: "3 sao",
    value: StarFilterType.Three,
  },
];

export const CASTLE_DATA = {
  tayQuangThanh: {
    label: "Tây Quang Thành",
    description:
      'Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận "Tây Quang Phản Kích." Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng "thành bất khả xâm phạm" lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.',
    image: "tay-quang-thanh.svg",
  },
  hoaPhuongThanh: {
    label: "Hỏa Phượng Thành",
    description:
      'Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.',
    image: "hoa-phuong-thanh.svg",
  },
  thanLongThanh: {
    label: "Thần Long Thành",
    description:
      "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
    image: "than-long-thanh.svg",
  },
  leHoaThanh: {
    label: "Lê Hoa Thành",
    description:
      "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
    image: "le-hoa-thanh.svg",
  },
};

export const LEGION_DATA = {
  boBinh: {
    label: "Bộ binh",
    image: "skill-sample.png",
  },
  canQuet: {
    label: "Càn quét",
    image: "skill-sample.png",
  },
  congThanh: {
    label: "Công thành",
    image: "skill-sample.png",
  },
  daTai: {
    label: "Đa tài",
    image: "skill-sample.png",
  },
  hoTro: {
    label: "Hỗ trợ",
    image: "skill-sample.png",
  },
  hoaLuc: {
    label: "Hỏa Lực",
    image: "skill-sample.png",
  },
  kyNang: {
    label: "Kỹ Năng",
    image: "skill-sample.png",
  },
  phongThu: {
    label: "Phòng Thủ",
    image: "skill-sample.png",
  },
  thanhTri: {
    label: "Thành Trì",
    image: "skill-sample.png",
  },
  thuThap: {
    label: "Thu Thập",
    image: "skill-sample.png",
  },
  yeuCau: {
    label: "Yêu Cầu",
    image: "skill-sample.png",
  },
  cungThu: {
    label: "Cung thủ",
    image: "skill-sample.png",
  },
};

export const CHARACTER_LIST = [
  {
    id: "1",
    name: "Lưu Quang",
    level: 5,
    biography:
      "Lưu Quang là một trong những người lãnh đạo thành lập nên Tây Quang Thành. Thông thạo sông nước, quen thuộc núi rừng, được một vị kỳ nhân nhận làm học trò và tu luyện nơi non xanh nước biếc. Vào thời buổi Tây Quang thành chịu sự áp bực của chế độ cũ, nhân dân sống lầm than, Lưu Quang đã lãnh đạo nhân dân lầm than, lập lại hòa bình, trật tự mới cho Tây Quang Thành. Ông trở thành một lãnh tụ vĩ đại ở Tây Quang Thành, là người đặt nền móng đầu tiên cho triều đại thịnh trị mới ở nơi đây. Với hiểu biết sâu rộng về thiên nhiên và muôn loài được truyền dạy từ thần nhân cùng khả năng chỉ huy thiên bẩm, Lưu Quang đã gây dựng nên một thành trì giàu mạnh, phát triển về kỹ thuật trồng trọt chăn nuôi, đồng thời sở hữu binh đoàn kỳ nhân dị sĩ bí ẩn nhất đại lục.",
    model: "TranHungDao.png",
    skills: [
      {
        label: "Sông cồn sóng động",
        description:
          "Sông cồn sóng động: Kỹ năng chủ động dùng sức mạnh nước tấn công kẻ địch",
        image: "skill-sample.png",
      },
      {
        label: "Thủy quái thần quân ",
        description:
          "Thủy quái thần quân: Triệu hồi thủy quái sông Đà hỗ trợ tấn công (Chủ động)",
        image: "skill-sample.png",
      },
      {
        label: "Môn sinh của Thần ",
        description:
          "Môn sinh của Thần: Tăng sản lượng sản xuất trong thế lực lên 20% (Bị động)",
        image: "skill-sample.png",
      },
      {
        label: "Tản Viên chi hồn ",
        description:
          "Tản Viên chi hồn: Tăng sức mạnh tấn công bộ binh lên 5%, tăng khả năng phòng thủ trước cung binh thêm 10%. Sức mạnh che chở vĩ đại đến từ Tản Viên Sơn Thánh",
        image: "skill-sample.png",
      },
      {
        label: "Chủ soát kỳ nhân ",
        description:
          "Chủ soái kỳ nhân: Tăng chỉ số binh đoàn Kỳ Nhân lên 25% (Bị động)",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Bộ binh",
        image: "skill-sample.png",
      },
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        label: "Kỳ nhân binh",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        'Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận "Tây Quang Phản Kích." Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng "thành bất khả xâm phạm" lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.',
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "2",
    name: "Ngô Thành",
    level: 3,
    biography:
      "Ngô Thành sinh ra trong một gia đình nghèo khó. Năm lên 6, bố mẹ cậu cùng nhau từ giã cõi trần. Ngô Thành được nhận nuôi bởi một vị tướng quân đã già sống ẩn dật trong núi Tản. Ngay từ thuở nhỏ, cậu đã bộc lộ niềm yêu thích của mình với đánh trận và điều binh khiển tướng. Sau khi biết được điều đó, cha nuôi của cậu dốc lòng dạy dỗ mười năm, truyền hết cho cậu mọi tài học và kinh nghiệm chiến trường. Năm mười sáu tuổi, Ngô Thành từ biệt cha nuôi, theo nhập Tây Quang Thành. Chàng lập được nhiều chiến công hiển hách, trở thành cánh tay đắc lực của thành chủ. Thế nhưng công trạng nổi trội của chàng cũng kéo theo lòng thù ghét từ phía kẻ địch. Những kẻ thù của Ngô Thành đã tìm về nơi chàng sinh ra và bắt giết cha nuôi của chàng. Thành chủ tính tình yếu đuối, muốn tránh nặng tìm nhẹ, bỏ qua điều này khiến Ngô Thành uất hận trong lòng. Về sau trong nội loạn, thành chủ bị ngộ sát, Ngô Thành được quần chúng tôn lên làm lãnh đạo mới. Chàng vận dụng hết mọi sở học dẹp nội loạn trong thành, điều chỉnh lại quân đội, chỉ huy họ tác chiến thắng lợi ở những nơi điều kiện hiểm nghèo nhất, giành được rất nhiều tin yêu của dân chúng. Ngô Thành bảo vệ thành trăm năm bình an, trở thành hộ thần trong lòng người dân. Sự công minh, chí công vô tư của chàng trở thành mẫu mực của một vị lãnh đạo mà người đời sau lưu truyền ngợi ca. ",
    model: "TranThuDo.png",
    skills: [
      {
        label: "Thiên tài chỉ huy",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Mài sắt thành kim",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Túc trí đa mưu",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Nội bất xuất ngoại bất nhập",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Minh chủ vô song",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Bộ binh",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        'Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận ""Tây Quang Phản Kích."" Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng ""thành bất khả xâm phạm"" lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.',
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "3",
    name: "Ngô Lực",
    level: 4,
    biography:
      "Có một truyền thuyết về đứa trẻ sinh ra trong ngọn lửa, trên tay cầm một sợi lông phượng dài lộng lẫy, sau này lớn lên sẽ trở thành một nhân vật vĩ đại cứu vớt người dân khỏi địa ngục lửa. Thế nhưng, lời sấm này chỉ mang lại cho đứa trẻ toàn sự bất hạnh. Khi thành chủ Hỏa Phượng Thành nghe được tin này đã cho rằng đứa trẻ sinh ra để thay thế mình, ông ta đã tìm giết hết những đứa nhỏ dưới 1 tuổi trong thành Hỏa Phượng. Ngô Lực, đứa trẻ trong truyền thuyết được mẹ mình giấu đi, lén mang ra khỏi thành, lang bạt lớn lên trong sa mạc khô cằn và bị tôi luyện suốt mười tám năm bởi cái nóng của dung nham trong khu mỏ pha lê. Tâm tư trong suốt, tính tình lương thiện, trời sinh thần lực, sinh mệnh bất diệt. Ngô Lực với trái tim nhân ái đã hi sinh thân mình cứu những người thợ mỏ thoát khỏi một vụ sập hầm diện rộng, sau đó thức tỉnh huyết mạch phượng hoàng, đạt được năng lượng sinh mệnh vô hạn và trí tuệ thần minh. Về sau, Ngô Lực trở lại Hỏa Phượng Thành. Chàng thanh trừng u nhọt, giải quyết khó khăn, trừng phạt tội ác của thành chủ và trở thành người lãnh đạo tối cao của Hỏa Phượng Thành, đúng như lời sấm truyền từng nói.",
    model: "TranQuocToan.png",
    skills: [
      {
        label: "Ngọn lửa sinh mệnh",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Thiêu đối sinh mệnh",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Khiên dung nham",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Khéo tay hay làm",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Kẻ báo thù",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Hỏa pháo",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Hỏa Phượng Thành",
      description:
        'Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.',
      image: "hoa-phuong-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "4",
    name: "Lý Nam",
    level: 5,
    biography:
      "Sinh ra và lớn lên ở vùng đất Thần Long Thành địa linh nhân kiệt, Lý Nam là một thiếu niên tài hoa vang xa, được người dân nơi đây ca tụng là Trí Tuệ Thần Long. Ba tuổi biết đọc, năm tuổi biết viết, mười tuổi đã trở thành trí giả nức tiếng gần xa. Ông là một nhà ngoại giao tài ba, thông thạo sử dụng các thứ tiếng, tương truyền ông đã sử dụng một bộ ký tự duy nhất có thể ghi lại lời sấm truyền của Thần Long trên ngọc rồng. Hơn nữa ông còn là người am hiểu văn hóa của các thành lân cận. Trí tuệ ngút trời, tấm lòng thương dân nhân hậu, Lý Nam trở thành vị thành chủ trẻ tuổi nhất, dẫn dắt thành trì của mình phát triển mạnh mẽ mọi phương diện: Kinh tế, khoa học kỹ thuật, quân sự, ghi danh vào lịch sử với hàng loạt phát minh hữu ích cho nhân loại và sức mạnh khủng khiếp của đội quân máy móc do ông tạo ra.",
    model: "LyNam.png",
    skills: [
      {
        label: "Thần long chi tử",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Trí tuệ sắc nhọn",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Bảo hộ của rồng",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Thiên tài kỹ thuật",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Long hồn chi ngữ",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Hỏa pháo",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "5",
    name: "Trần Nghĩa Lộ",
    level: 5,
    biography:
      "Trần Nghĩa Lộ cao to vạm vỡ, sức mạnh bạt sơn cửu đỉnh, giọng nói ồm ồm như sấm rền, cánh tay to như gốc cây thô. Thời thơ ấu bất hạnh, mồ côi từ nhỏ, Trần Nghĩa Lộ phải một mình làm việc quần quật từ sáng đến tối. Sau khi bị phát hiện là có thần lực, chàng được đón nhận nhiều hơn, cuộc sống cũng khấm khá hơn. Tuổi trẻ nông nổi, do mâu thuẫn với trai trẻ trong làng, Trần Nghĩa Lộ bị thổ phỉ mê hoặc, trở thành cướp đường. Sức mạnh của chàng khiến băng cướp này trở nên nổi danh, còn chiếm một ngọn núi trong khu vực, tự xưng Sơn Thần Bang. Sau này thần bình từ Thần Long Thành chủ phái đến tiêu diệt thổ phỉ, thấy Trần Nghĩa Lộ sức mạnh kinh người, còn giữ được bản tâm lương thiện, liền đưa chàng về chủ thành, giao cho lão binh nuôi dạy. Trần Nghĩa Lộ nhập ngũ muộn khi đã quá hai tư tuổi, nhưng nhờ tính tình hào sảng, thần lực trời sinh, ông nhanh chóng trưởng thành, hòa nhập, trở thành một vị tướng quân vĩ đại bảo hộ cho con dân Thần Long Thành.",
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Bài sơn đảo hải",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Hung thần chi hồn",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Thần Lực trời sinh",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Vua Núi",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Hổ Gầm",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Hỏa pháo",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "6",
    name: "Mạc Đăng Khải",
    level: 5,
    biography:
      "Mạc Đăng Khải, mệnh danh Thần Nông chi tử, người được đồn thổi là có thể thổi hạt thóc thành cây lúa, nhấc cánh tay là đồng lúa chín vàng, khiến cho dân chúng một vùng Lê Hoa Thành có một đời trù phú ấm no. Lớn lên trong nghèo đói, khao khát cả đời của Mạc Đăng Khải chính là có một kho lương ăn mãi không hết, có một cánh đồng lúa cò bay hết cánh. Sau khi trở thành người nắm quyền, Mạc Đăng Khải đã cống hiến rất nhiều cho kỹ thuật canh tác của vùng đất Lê Hoa, đồng thời vang danh nhờ những trận phòng thủ thành công mỹ mãn trước nạn cướp bóc lương thực đến từ những thế lực thù địch.",
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Đội quân giàu có",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Mùa màng bội thu",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Kho lương bất khả xâm phạm",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Hai chiếc liềm",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Thần Nông chi tử",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Bộ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Kỵ binh",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "7",
    name: "Trần Thành Đạt",
    level: 5,
    biography:
      'Đệ Nhất Công Tử của Lê Hoa thành, nổi danh từ nhỏ với gia thế huy hoàng, sống cuộc sống xa hoa, phóng túng, không ý chí. Người dân Lê Hoa truyền tai nhau rằng:"Thói ăn chơi của Thành Đạt ngay cả thành chủ Lê Hoa cũng không sánh kịp". Sau chính biến Lê Hoa, ông mất tất cả, từ quyền lực đến danh tiếng, trở thành kẻ lang thang đầu đường xó chợ. Khi sắp chết đói, ông được một cô bé ăn mày tốt bụng nhặt về và chăm sóc.  Ông được một cô bé ăn mày tốt bụng nhặt về khi sắp chết đói. Được cô bé chăm sóc, ông đã nhận bé làm con gái nuôi, tâm chí thức tỉnh, tu chí lập nghiệp, mong muốn cho con mình một mái ấm sung túc. Là con nhà danh giáo, Trần Thành Đạt cũng có tài hoa hơn người, cầm kỳ thi họa, cung đao kiếm kỵ mọi nghề đều thông. Về sau ông nghiêm túc làm việc lập tức được trọng dụng, trở thành một tướng quân quyền thế ngập trời, địa vị vượt xa gia thế ngày xưa. Con gái ông cũng được gả cho một vị tướng tài ba đến từ Thần Long Thành, đời sau phú quý bất tận. ',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Thế Ngoại Đào Nguyên",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Công tử vô song",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Lãng tử hồi đầu",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Thập toàn thập mỹ",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Phụ thân chi nghĩa",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Bộ binh",
        image: "skill-sample.png",
      },
      {
        label: "Cung binh",
        image: "skill-sample.png",
      },
      {
        label: "Quân sư",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "8",
    name: "Lý Thanh",
    level: 4,
    biography:
      'Lý Thanh hay còn được biết đến với danh xưng "Thiên Quang Kiếm Vũ". Là tướng quân và chiến lược gia tài ba của Tây Quang Thành, đảm nhiệm việc vạch ra chiến lược và dẫn dắt quân đội trong những trận chiến quyết định. Lý Thanh là người trầm lặng, điềm tĩnh và thâm sâu. Ông được biết đến với sự nhẫn nại và khả năng nhìn xa trông rộng, luôn đặt lợi ích của toàn thành lên trên hết. Dù không thường biểu lộ cảm xúc, Lý Thanh lại mang sức cuốn hút kỳ lạ nhờ trí tuệ và tài năng xuất chúng của mình.  Là một bậc thầy sử dụng kiếm và ngựa, Lý Thanh nổi tiếng với chiêu thức "Thiên Quang Kiếm Vũ", một phong cách chiến đấu kết hợp giữa kiếm pháp uyển chuyển và sức mạnh áp đảo. Không chỉ mạnh mẽ trong chiến đấu, ông còn là người tinh thông địa thế và thời cơ, thường sử dụng các chiến thuật như mai phục và phòng ngự kéo dài để áp đảo kẻ thù.Trong trận "Quang Vệ Thủ Thành," khi kẻ địch dùng mưu tấn công từ ba mặt, Lý Thanh đã nhận ra ý đồ của chúng. Ông tổ chức phòng ngự ở cổng chính và chỉ huy đội quân tinh nhuệ thực hiện đợt phản công từ trong ra ngoài, phá tan vòng vây. Cú lật ngược tình thế này không chỉ bảo vệ được Tây Quang Thành mà còn tiêu diệt phần lớn quân địch, khiến chúng phải rút lui hoàn toàn.Với biệt hiệu "Thiên Quang Kiếm Vũ," Lý Thanh không chỉ là bức tường thành vững chắc của Tây Quang Thành mà còn là biểu tượng của trí tuệ, sự uyển chuyển và lòng trung nghĩa.',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Quang Kiếm Tàn Ảnh",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Thiên Quang Hộ Thể",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Quang Ảnh Kiếm Lưu",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Kiếm Vũ Thiên Quang",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Thiên Quang Trấn Pháp (Chiêu Cuối)",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cavalry",
        image: "skill-sample.png",
      },
      {
        label: "Sweeper",
        image: "skill-sample.png",
      },
      {
        label: "Mobility",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        'Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận "Tây Quang Phản Kích." Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng "thành bất khả xâm phạm" lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.',
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "9",
    name: "Lê Quang Khải",
    level: 4,
    biography:
      'Lê Quang Khải được nhắc đến với cái tên "Hỏa Phượng Thần Tướng" là tướng lĩnh quân đội của Hỏa Phượng Thành, đảm nhiệm vai trò chỉ huy các cuộc tấn công và phòng thủ, đồng thời là người gìn giữ ngọn lửa biểu tượng của thành. Lê Quang Khải là một con người nhiệt huyết, táo bạo nhưng cũng đầy sâu sắc. Ông có tư duy chiến lược sắc bén, luôn tiên phong trong mọi cuộc chiến và khích lệ tinh thần binh sĩ bằng sự quả cảm của mình. Tuy nhiên Lê Quang Khải là một người có tính khí nóng nảy. Dưới thời cai trị của thành chủ đời thứ 5 của Hỏa Phượng Thành, do bất đồng quan điểm với thành chủ, và bất mãn với nhiều chính sách. Ông đã liên kết với một số quan chức, lãnh đạo một toán quân nhằm âm mưu lật đổ thành chủ. Tuy nhiên cuộc khởi nghĩa đã không thành công, ông và những người liên quan đã bị sử trảm vào tội phản quốc.',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Hỏa Long Trảm",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Phượng Hoàng Bạo Phát",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Hỏa Phụng Lưu Nghi",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Bất Diệt Phượng Hoàng",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Thần Phụng Quy Nhất",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Command",
        image: "skill-sample.png",
      },
      {
        label: "siege",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Hỏa Phượng Thành",
      description:
        'Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.',
      image: "hoa-phuong-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "10",
    name: "Phạm Quang Tuấn",
    level: 4,
    biography:
      'Phạm Quang Tuấn hay còn được biết tới với cái tên " Long Uy Hộ Pháp ". Là Hộ thành tướng của Thần Long Thành, được giao trọng trách duy trì trật tự, an ninh trong thành. Phạm Quang Tuấn là người cứng rắn nhưng luôn công bằng. Ông có ý chí kiên định, lòng trung thành không gì lay chuyển và luôn đặt sự an nguy của dân chúng lên hàng đầu. Dưới vẻ ngoài nghiêm nghị, ông là người quan tâm sâu sắc đến thuộc hạ và dân thường, thường tự mình kiểm tra để đảm bảo đời sống của người dân trong thành ổn định. Ông nổi danh với võ nghệ cao cường và khả năng điều quân điêu luyện. Sở trường của Phạm Quang Tuấn là sử dụng kiếm, vũ khí mang sức mạnh bùng nổ và uy lực như rồng cuộn. Ngoài ra, ông cũng là một chiến lược gia sắc sảo, thường lên kế hoạch phản công chớp nhoáng khi thành bị vây hãm. Trong trận đại chiến Thần Long Thành, khi kẻ địch tập kích bất ngờ vào ban đêm, Phạm Quang Tuấn đã dẫn đầu đội quân hộ thành ngăn chặn, đánh lui địch thủ áp đảo về quân số. Ông còn tổ chức một cuộc phản kích thần tốc, tiêu diệt các trại địch bên ngoài, giành lại thế trận. Trận thắng này không chỉ bảo vệ Thần Long Thành mà còn đưa danh tiếng của Phạm Quang Tuấn vang xa như một biểu tượng của lòng trung kiên và sức mạnh bất khả chiến bại. Với biệt hiệu "Long Uy Hộ Pháp", ông được nhân dân tôn kính như người hùng hộ mệnh của Thần Long Thành.',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Kiếm Vũ Long Hành",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        label: "Hộ Chủ Long Giáp",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        label: "Kiếm Long Thịnh Nộ",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        label: "Long Ảnh Kiếm Kích",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        label: "Thần Long Kiếm Vũ",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cavalry",
        image: "skill-sample.png",
      },
      {
        label: "siege",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "11",
    name: "Lý Minh Uy",
    level: 4,
    biography:
      'Lý Minh Uy được biết đến bởi danh xưng "Kiếm Hoa Bất Bại". Từ nhỏ ông đã có sức khỏe hơn người, thành thạo kiếm thuật từ nhỏ. Tương truyền trong một lần đi vào rừng săn bắt, ông đã giết chết một đôi báo hoa khi chỉ mới tuổi niên thiếu. Khi trưởng thành, ông thành công thi tuyển vào cấm vệ quân và rất được tín nhiệm. Tính cách của ông hòa quyện giữa sự mạnh mẽ quyết đoán và lòng yêu thương chân thành, khiến cả binh lính lẫn dân thường đều hết mực kính trọng. Lý Minh Uy là bậc thầy song kiếm thuật, sở hữu chiêu thức "Kiếm Hoa Chấn Vũ," một kỹ năng huyền thoại kết hợp sự tinh tế của kiếm pháp và sức mạnh dữ dội. Ngoài ra, ông còn là người có tài ngoại giao, thường dùng lý lẽ và sự khéo léo để giảm thiểu chiến tranh và bảo toàn lực lượng. Trong trận "Bạch Lê Phản Kích," khi Lê Hoa Thành bị bao vây bởi một đội quân đông gấp ba lần, Lý Minh Uy đã triển khai một kế hoạch phòng thủ vững chắc, đồng thời chỉ huy đội kỵ binh thực hiện đòn phản công bất ngờ từ cánh trái. Với chiêu "Kiếm Hoa Chấn Vũ," ông dẫn đầu đội quân xông vào trung tâm doanh trại địch, phá hủy toàn bộ hệ thống hậu cần và buộc quân địch phải tháo chạy trong hỗn loạn. Biệt danh "Kiếm Hoa Bất Bại" không chỉ thể hiện kỹ năng chiến đấu siêu phàm của Lý Minh Uy mà còn khắc họa tinh thần bất khuất, sự kiên cường và lòng nhân từ của một vị tướng luôn bảo vệ quê hương và dân tộc.',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Kiếm Hoa Đảo Hải",
        description:
          "Gây thiệt hại lớn cho mục tiêu (Hiệu lực DMG {0}) và chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành {1}).",
        image: "skill-sample.png",
      },
      {
        label: "Nhất Kiếm Nhất Hoa",
        description:
          "Đội gây thêm {0} thiệt hại cho phe nổi dậy và các quân trung lập.",
        image: "skill-sample.png",
      },
      {
        label: "Chia Sẻ Chiến Công",
        description:
          "Tăng mức tăng EXP cho tất cả Chỉ huy trong Biệt đội thêm {0}.",
        image: "skill-sample.png",
      },
      {
        label: "Hoa Khai",
        description:
          "Khi ra khỏi trận chiến, chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành {0}).",
        image: "skill-sample.png",
      },
      {
        label: "Kiếm Hoa Chấn Vũ",
        description:
          "Khi ra khỏi trận chiến, chữa lành một phần quân bị thương nhẹ (Hiệu lực chữa lành 2.000).",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cavalry",
        image: "skill-sample.png",
      },
      {
        label: "siege",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "12",
    name: "Lý An Tư",
    level: 4,
    biography:
      "Trong thời kì loạn lạc, khi Tây Quang Thành bị quân nghịch phản nổi dậy đánh phá. Lý An Tư - con gái của thành chủ Tây Quang Thành, nổi tiếng với vẻ đẹp tinh khôi và trí tuệ sắc sảo đã đồng ý với đề nghị của cha mình là dâng công chúa An Tư cho người đứng đầu quân phản nghịch nhằm làm chậm bước tiến quân. Trái tim nàng quặn đau khi phải rời xa quê hương, nhưng nàng chấp nhận số phận, biết rằng sự hi sinh của mình có thể đem lại cơ hội cho đất nước. Bằng trí tuệ và sự khéo léo, An Tư làm say mê kẻ thù, kéo dài thời gian để quân dân Tây Quang củng cố lực lượng. Cuối cùng, khi kế sách thành công, An Tư tự vẫn, giữ trọn lòng trung trinh với quê hương Tây Quang. Nàng được người dân Tây Quang lập đền thờ và tôn kính như một vị anh hùng của Tây Quang Thành.",
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Tây Quang Nữ Thục",
        description: "Tăng 20% khả năng hồi phục quân đội khi nghỉ ngơi",
        image: "skill-sample.png",
      },
      {
        label: "Mỹ Nhân Quốc",
        description: "Tăng 15% năng suất tài nguyên khi thu thập",
        image: "skill-sample.png",
      },
      {
        label: "Quang Ảnh Vệ Nữ",
        description: "Tăng 10% khả năng phòng thủ khi trấn thủ",
        image: "skill-sample.png",
      },
      {
        label: "Thần Nữ",
        description: "Giảm 10% sát thương nhận vào khi giao tranh",
        image: "skill-sample.png",
      },
      {
        label: "Vì đại nghĩa",
        description:
          "Tăng 10% tốc độ di chuyển và 10% khả năng kháng sát thương",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Mutil-Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Support",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        "Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận Tây Quang Phản Kích. Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng thành bất khả xâm phạm lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.",
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "13",
    name: "Lý Cư Nhiên",
    level: 3,
    biography:
      'Lý Cư Nhiên là con trai thứ của Thành Chủ đời thứ tư Thần Long Thành, nổi danh từ nhỏ bởi trí tuệ hơn người, tám tuổi đã biết làm thơ, mười tuổi thông hiểu kinh sử. Ông được cha rèn rũa và định hướng trở thành một tướng lĩnh suất chúng, là cánh tay phải đắc lực cùng anh trai cả (người sẽ trở thành thành chủ đời kế tiếp) tung hoành nơi sa trường, bảo vệ bờ cõi. Sở trường của ông là kỵ xạ. Người ta kể rằng, trong một cuộc săn bắn cùng cha, ông đã dùng cung tên duy nhất bắn trúng mắt một con sói đầu đàn đang lao về phía đoàn người. Có lần, để thử tài nghệ, ông đứng trên lưng ngựa phi nhanh mà vẫn bắn trúng tâm một chiếc lá nhỏ trôi theo dòng nước. Trong thời kì chiến tranh ở Thần Long Thành, với con mắt tinh anh và tài nhìn người của mình, ông là người đã phát hiện ra gián điệp của kẻ địch gài vào. Về sau tên này trong lúc bị tra tấn, đã khai ra nhiều thông tin hữu ích giúp Thần Long Thành giành chiến thắng, giành lại phần chủ quyền bị rơi vào tay kẻ địch trước đó.Với biệt danh là "Nhãn thần" ông được người dân và binh lính tôn kính như một biểu tượng của sự sắc bén và chính trực.',
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Vân Quân Kích",
        description:
          "Yêu cầu thịnh nộ: 1000 (mana tiêu hao khi tướng dùng skill chủ động).\nGây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 200) \n- Tăng số nhân DMG trực tiếp: 200/ 300/ 400/ 500/ 600",
        image: "skill-sample.png",
      },
      {
        label: "Thần Kỵ Vận Tốc",
        description:
          "Tăng SPD di chuyển của kỵ binh thêm 1% và ATK thêm 1%.\n\n- Tăng tốc SPD du lịch của kỵ binh: 1%/ 2%/ 3%/ 4%/ 5%\n- Tăng ATK kỵ binh: 1%/ 2%/ 3%/ 4%/ 5%. \n\nMở khóa khi vị tướng được thăng cấp lên 2 sao",
        image: "skill-sample.png",
      },
      {
        label: "Khiên Nhãn Thần",
        description:
          "Khi bị tấn công, có 10% cơ hội giảm 10% toàn bộ thiệt hại phải nhận trong lượt tiếp theo.\n\n- Giảm DMG: 10%/ 15%/ 20%/ 30%/ 40%\n\nMở khóa khi vị tướng được thăng cấp lên 3 sao",
        image: "skill-sample.png",
      },
      {
        label: "Thiên Nhãn",
        description:
          "Khi còn lại ít hơn 50% quân, tăng DMG gây ra thêm 2% và tốc độ di chuyển thêm 2%.\n\n- Tăng tốc DMG: 2%/ 4%/ 7%/ 10%/ 15%.\n- Tăng tốc SPD di chuyển: 2%/ 4%/ 7%/ 10%/ 15%. \n\nMở khóa khi vị tướng được thăng cấp lên 4 sao",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cavalry",
        image: "skill-sample.png",
      },
      {
        label: "Generalr",
        image: "skill-sample.png",
      },
      {
        label: "Mobility",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "14",
    name: "Lý Phượng",
    level: 3,
    biography:
      "Lý Phượng, con gái của một gia đình trí thức lưu vong từ Hỏa Phượng Thành, lớn lên tại Lê Hoa Thành trong thời kỳ loạn lạc. Từ nhỏ, bà đã bộc lộ sự thông minh, quả cảm, và tài năng võ nghệ vượt trội. Khi trưởng thành, bà gặp Tổng Binh Lê Hoa Thành trong một dịp tình cờ và gây ấn tượng mạnh mẽ với ông bằng sự am hiểu binh pháp và lòng yêu nước cháy bỏng. Lý Phượng trở thành một trong những quân sư thân cận nhất của Tổng Binh, cùng ông lãnh đạo quân đội trong các trận chiến quan trọng bảo vệ Lê Hoa Thành khỏi quân xâm lược phương Bắc. Bà nổi danh với những chiến lược tài tình, như trận phục kích tại phía Nam Lê Hoa thành, nơi bà chỉ huy quân mai phục khiến đội quân địch hùng mạnh hoàn toàn tan rã. Không chỉ là một chiến lược gia kiệt xuất, Lý Phượng còn hết lòng vì nghĩa lớn, coi trọng sự sống của binh sĩ và dân chúng. Bà luôn sát cánh cùng Tổng Binh, không ngừng cống hiến để giữ vững hòa bình cho thành trì. Người đời gọi bà là 'Phượng Hoàng Quân Sách,' biểu tượng cho trí tuệ và lòng trung nghĩa bất diệt.",
    model: "TranNghiaLo.png",
    skills: [
      {
        label: "Hỏa Phượng Liệt Sát",
        description:
          "Yêu cầu thịnh nộ: 1000 (mana tiêu hao khi tướng dùng skill chủ động). Gây DMG cho một mục tiêu (Hiệu lực DMG 50) và ở lượt tiếp theo, gây thêm DMG mỗi giây cho cùng một mục tiêu (Hiệu lực DMG 50) trong 3 giây.\n- Tăng số nhân DMG trực tiếp: 50/ 70/ 90/ 120/ 150.\n- Tăng tốc hệ số DMG bổ sung: 50/ 70/ 90/ 120/ 150",
        image: "skill-sample.png",
      },
      {
        label: "Thạch Điền Cơ",
        description:
          "Tăng SPD thu thập gỗ thêm 3% và SPD thu thập Quặng sắt và Lúa thêm 2%.\n- Khai thác gỗ SPD Boost: 3%/ 6%/ 10%/ 15%/ 20%.\n- Thu thập SPD Boost (Tài nguyên khác): 2%/ 4%/ 7%/ 10%/ 15%.\n\n mở khóa khi vị tướng được thăng cấp lên 2 sao",
        image: "skill-sample.png",
      },
      {
        label: "Phượng Lôi Trấn Định",
        description:
          "Tăng sức chứa quân đội thêm 5%.\n- Tăng sức chứa: 5%/ 10%/ 15%/ 20%/ 30%.\n\n mở khóa khi vị tướng được thăng cấp lên 3 sao",
        image: "skill-sample.png",
      },
      {
        label: "Phượng Hoàng Quân Sách",
        description:
          "Nhận thêm tài nguyên 2% khi thu thập.\n- Tăng tốc thu thập tài nguyên: 2%/ 4%/ 6%/ 8%/ 10%.\n\n mở khóa khi vị tướng được thăng cấp lên 4 sao",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Multi - Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "le-hoa-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "15",
    name: "Lê Ngọc",
    level: 2,
    biography:
      "Lê Ngọc là một nữ tướng tài ba, sinh ra trong một gia đình nông dân ở vùng đất miền núi phía Bắc, Hỏa Phượng thành. Khi quân xâm lược của thế lực cũ chiếm đóng, áp bức dân làng và tàn phá quê hương, Lê Ngọc quyết tâm đứng lên bảo vệ người dân. Với khí chất kiên cường, nàng huấn luyện dân làng thành một đội quân tinh nhuệ, chủ yếu dựa vào chiến thuật đánh du kích và sử dụng địa hình để tấn công quân địch. Nổi bật nhất trong sự nghiệp của Lê Ngọc là trận chiến tại ngoại ô phía Bắc thành. Bà đích thân cưỡi ngựa xông pha trận mạc, đích thân dẫn dắt đội quân đánh tan quân xâm lược dù số lượng quân địch gấp nhiều lần. Hình ảnh Lê Ngọc cưỡi ngựa dương cao cung tên đã trở thành biểu tượng cho tinh thần chiến đấu kiên cường của Hỏa Phượng. Tuy cuối cùng bà hy sinh trong trận chiến quyết định nhưng tên tuổi bà vẫn được sử sách lưu danh và trở thành một trong những nữ tướng hiếm hoi trong lịch sử của Hỏa Phượng Thành.",
    model: "LeNgoc.png",
    skills: [
      {
        label: "Độc Tiễn",
        description:
          "Yêu cầu thịnh nộ: 1000 (mana tiêu hao khi tướng dùng skill chủ động). Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 50).\n- Tăng số nhân DMG trực tiếp: 50/ 60/ 70/ 80/ 100",
        image: "skill-sample.png",
      },
      {
        label: "Xạ Tiễn Đoạt Mệnh",
        description:
          "Toàn đội quân gây thêm 2% thiệt hại cho quân nổi dậy.\n- DMG Boost chống lại quân địch: 2%/ 4%/ 6%/ 8%/ 10%.\n\n mở khóa khi vị tướng được thăng cấp lên 2 sao",
        image: "skill-sample.png",
      },
      {
        label: "Hùng Tiễn Đoạt Phách",
        description:
          "Tăng ATK cho cung thủ thêm 1%.\n- Cung thủ tăng ATK: 1%/ 2%/ 3%/ 4%/ 5%.\n\n mở khóa khi vị tướng được thăng cấp lên 3 sao",
        image: "skill-sample.png",
      },
      {
        label: "Thần Tiễn Hộ Thân",
        description:
          "Tăng DEF của cung thủ lên 1%.\n- Tăng tốc DEF của cung thủ lên: 1%/ 2%/ 3%/ 4%/ 5%.\n\n mở khóa khi vị tướng được thăng cấp lên 4 sao",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Archer",
        image: "skill-sample.png",
      },
      {
        label: "Sweeper",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Hỏa Phượng Thành",
      description:
        "Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi 'Hỏa Phượng Thành' bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.",
      image: "hoa-phuong-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "16",
    name: "Lê Hoa",
    level: 3,
    biography:
      "Lê Hoa là một chính khách người Tây Quang Thành, vốn xuất thân từ một gia đình nông dân bình thường, lón lên tại vùng ngoại ô Tây Quang Thành. Tuy nhiên từ bé Lê Hoa đã nổi tiếng là một mỹ nữ tài sắc vẹn toàn. Một ngày nọ, khi thành chủ đi ngang qua, thấy Lê Hoa vừa xinh đẹp vừa điềm tĩnh chăm sóc vườn tược, ông động lòng thương nhớ. Về sau thành chủ rước nàng về làm phu nhân. Ban đầu, bà sống ẩn mình nơi nội cung, chăm lo cho gia đình, nhưng khi chiến sự bùng nổ bà cùng chồng tham gia chuyện chính sự. Khi thành chủ tập trung vào việc quân sự và giữ vững vị thế nội bộ, Lê Hoa đảm nhiệm vai trò ngoại giao, điều hành thương mại, và giải quyết các tranh chấp chính trị. Với sự nhạy bén, bà không chỉ duy trì sự thịnh vượng của Tây Quang Thành mà còn củng cố liên minh với các thành bang lân cận. Về sau khi chồng mất, con trai bà lên ngôi thành chủ nhưng vì tuổi con nhỏ nên Lê Hoa đảm nhiệm vai trò nhiếp chính, thay con gánh vác quốc sự. Trong thời gian này, bà thi hành nhiều chính sách bang giao tài tình, tránh cho Tây Quang Thành khỏi những hiểm họa xâm lăng và giữ hòa hiếu với các thế lực lân bang. Dẫu mang thân nữ nhi, chuyên tâm vào đường lối hòa bình, Lê Hoa vẫn tinh thông võ nghệ, đặc biệt là giáo mác. Tương truyền thành chủ đời thứ 6 (con trai Lê Hoa), sau này lớn lên thành thạo kiếm thuật giáo mác như vậy là vì có Lê Hoa rèn luyện tư nhỏ. Bà là biểu tượng của trí tuệ, lòng kiên trung và tài năng lãnh đạo trong lịch sử Tây Quang Thành.",
    model: "LeHoa.png",
    skills: [
      {
        label: "Thiên Kích",
        description:
          "Yêu cầu thịnh nộ: 1000 (mana tiêu hao khi tướng dùng skill chủ động).\n Gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 75) và giảm tốc độ di chuyển của mục tiêu đó đi 10% trong 3 giây.\n- Tăng số nhân DMG trực tiếp: 75/ 100/ 125/ 150/ 200.\n- Giảm SPD di chuyển của kẻ thù: 10%/ 15%/ 20%/ 25%/ 30%.",
        image: "skill-sample.png",
      },
      {
        label: "Nhiếp chính",
        description:
          "Tăng SPD thu thập cho tất cả các loại tài nguyên thêm 3%.\n- Thu thập SPD boost: 3%/ 6%/ 10%/ 14%/ 18%.\n\n mở khóa khi chỉ huy được thăng cấp lên 2 sao",
        image: "skill-sample.png",
      },
      {
        label: "Chánh nữ",
        description:
          "Tăng sức chứa quân đội thêm 5%.\n- Tăng tốc tải: 5%/ 10%/ 15%/ 20%/ 30%.\n\n mở khóa khi chỉ huy được thăng cấp lên 3 sao",
        image: "skill-sample.png",
      },
      {
        label: "Mẫu Quân Hưng Thịnh",
        description:
          "Tăng sức chứa của toàn đội thêm 2% và giảm ATK thêm 2%.\n- Tăng kích thước đội quân: 2%/ 4%/ 6%/ 8%/ 10%.\n- Giảm ATK của kẻ địch: 2%/ 4%/ 6%/ 8%/ 10%.\n\nMở khóa khi chỉ huy được thăng cấp lên 4 sao",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Mutil Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        "Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận 'Tây Quang Phản Kích.' Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng 'thành bất khả xâm phạm' lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.",
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "17",
    name: "Triệu Thanh",
    level: 2,
    biography:
      "Triệu Thanh là một chàng trai xuất thân từ một gia đình quyền quý ở vùng đất Thần Long Thành. Dù được nuôi dưỡng trong nhung lụa và được giáo dục về văn hóa, chiến thuật và võ nghệ, nhưng tính cách của Triệu Thanh lại khác biệt so với những người cùng lớp. Anh không thích cuộc sống thượng lưu, thích tìm kiếm sự tự do và khám phá bản thân. Nhưng cuộc sống không phải lúc nào cũng như ý muốn. Khi triều đình Thần Long bị phân hóa, quân xâm lược phương Bắc gây áp lực lên các thành trì, Triệu Thanh quyết định ra đi tham gia nghĩa quân chống giặc. Sau khi lãnh đạo một đội quân nhỏ, anh đã lập được nhiều chiến công, đánh bại một số viên tướng địch và giải phóng nhiều vùng đất bị chiếm đóng. Tuy nhiên, chiến tranh không phải lúc nào cũng công bằng. Sau một lần bị phản bội trong trận chiến quyết định, Triệu Thanh phải chứng kiến cái chết của người thân yêu nhất của mình, điều đó làm anh quyết tâm hơn bao giờ hết. Sự kiên trì và tài năng chiến lược của anh khiến các tướng lĩnh đối thủ phải e ngại. Triệu Thanh dần trở thành một trong những tướng quân xuất sắc, bảo vệ biên cương và được nhiều người tôn kính.",
    model: "TrieuThanh.png",
    skills: [
      {
        label: "Hạ Hổ",
        description:
          "Yêu cầu thịnh nộ: 1000 (mana tiêu hao khi tướng dùng skill chủ động). Lập tức gây thiệt hại lớn cho một mục tiêu (Hiệu lực DMG 50). - Tăng số nhân DMG trực tiếp: 50/ 60/ 70/ 80/ 100",
        image: "skill-sample.png",
      },
      {
        label: "Bảo giáp vô song",
        description:
          "Tăng DEF của đội quân thêm 1%. - Tăng tốc DEF: 1%/ 2%/ 2%/ 3%/ 3%.\n\n mở khóa khi chỉ huy được thăng cấp lên 2 sao",
        image: "skill-sample.png",
      },
      {
        label: "Tinh Quân Thịnh Tài",
        description:
          "Tăng SPD thu thập đội thêm 2% và sức chứa đội thêm 2%. - Thu thập SPD boost: 2%/ 4%/ 6%/ 8%/ 10%. - Tăng tốc tải: 2%/ 4%/ 6%/ 8%/ 10%.\n\n mở khóa khi chỉ huy được thăng cấp lên 3 sao",
        image: "skill-sample.png",
      },
      {
        label: "Cường Quân",
        description:
          "Tăng sức chứa của đội thêm 1%. - Tăng kích thước đội quân: 1%/ 2%/ 3%/ 4%/ 5%.\n\n mở khóa khi chỉ huy được thăng cấp lên 4 sao",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Mutil Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Offense",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "18",
    name: "Lê Phong Hoàn",
    level: 4,
    biography:
      "Lê Phong Hoàn là một chiến binh kiên cường và trung thành, người đã ghi danh sử sách của Lê Hoa thành bằng tài năng thủ thành xuất chúng và lòng dũng cảm không khuất phục. Với thân hình cao lớn, đôi mắt sắc bén như chim ưng và mái tóc đen buộc gọn, anh mang dáng dấp của một vị tướng sinh ra để bảo vệ thành trì khỏi mọi cuộc xâm lăng. Trên chiến trường, Phong Hoàn nổi bật với cây thương dài bạc sáng, mỗi đường thương đều chứa đựng sự quyết đoán và sức mạnh áp đảo. Trong một trận chiến dành lại lãnh thổ của Tây Hoa Thành, Lê Phong Hoàn đã chỉ đạo tổ chức phục kích, đánh tan quân ngoại lai và dành lại lãnh thổ cho Lê Hoa Thành. Chiến thắng của ông đã góp phần hình thành nên lãnh thổ Lê Hoa Thành hoàn chỉnh như bây giờ.",
    model: "LePhongHoan.png",
    skills: [
      {
        label: "Hoa Ưng Trảm",
        description:
          "Tấn công tối đa 3 kẻ địch trong khu vực hình quạt một lần (hiệu lực DMG 150) và gây thêm DMG cho cùng kẻ thù đó ở lượt tiếp theo (hiệu lực DMG 50). nhận 10 nộ ứng vối mỗi kẻ địch trúng kỹ năng này. ",
        image: "skill-sample.png",
      },
      {
        label: "Vệ Tướng",
        description: "chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Lê Hoa Trận",
        description: "chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Kỳ Kỹ",
        description: "chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Hoa Ưng Kiếm Trận",
        description: "chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Infantry",
        image: "skill-sample.png",
      },
      {
        label: "Garrison",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "le-hoa-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "19",
    name: "Hoàng Văn Thành",
    level: 5,
    biography:
      "Hoàng Văn Thành một vị tướng tài ba của Thần Long Thành, là biểu tượng của sự kết hợp hoàn hảo giữa trí tuệ và quân sự. Xuất thân từ một gia đình học thức, anh không chỉ nổi bật với tài lãnh đạo mà còn được biết đến với khả năng sử dụng mưu trí để vượt qua những tình huống hiểm nghèo. Dáng vẻ thư sinh của Thần Long Thành luôn che giấu một chiến lược gia tinh thông, khéo léo và uyên bác. Trong thời kì loạn lạc khi Thần Long Thành bị bao vây bởi kẻ địch, ông đã sử dụng một chiến thuật độc đáo, vừa là mưu kế vừa là sự kết hợp giữa trí tuệ và nghệ thuật chiến tranh. Ông không vội vã ra quân, mà thay vào đó, viết một bức thư gửi cho tướng địch. Trong thư, Hoàng Văn Thành khéo léo chỉ trích các chiến lược mà quân địch đang áp dụng, đồng thời thể hiện sự tin tưởng vào chiến thắng của mình. Những lời văn tinh tế, sắc bén như một nhát kiếm vô hình, khiến tướng địch hoang mang và quân lính mất niềm tin. Khi thư đến tay quân địch, sự dao động đã lan rộng trong hàng ngũ của họ, khiến họ rơi vào thế yếu. Trận chiến kết thúc với chiến thắng vang dội cho Thần Long Thành. Hoàng Văn Thành không chỉ là một chiến lược gia tài ba mà còn là một người có tầm nhìn xa rộng, luôn biết cách sử dụng trí tuệ để đối phó với quân thù, bảo vệ quê hương một cách tinh tế và hiệu quả.",
    model: "HoangVanThanh.png",
    skills: [
      {
        label: "Vệ Long Trận",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Long Kích",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Vệ Long Đội",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Thao Quân",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Bậc Thầy Dụng Binh",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Command",
        image: "skill-sample.png",
      },
      {
        label: "Garrison",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "20",
    name: "Ngô Hiền Minh",
    level: 4,
    biography:
      "Ngô Hiền Minh, một vị đại thần và chiến lược gia xuất sắc của Tây Quang Thành, nổi danh không chỉ bởi tài năng quân sự mà còn bởi trí tuệ phi phàm và lòng trung nghĩa. Xuất thân trong gia đình nho học, ông sớm được rèn giũa cả văn lẫn võ. Khi chiến loạn nổ ra, Ngô Hiền Minh được giao nhiệm vụ phòng thủ thành trì chống lại thế lực xâm lăng hùng mạnh. Trận chiến bước vào thế nguy nan khi quân địch áp đảo, vây hãm thành nhiều tháng liền. Trong hoàn cảnh ấy, ông không chỉ khích lệ binh sĩ mà còn bày ra một kế sách táo bạo: Ông đích thân soạn một bài hịch đầy khí phách, gửi đến tướng địch. Trong bài hịch, ông không chỉ phơi bày những điểm yếu trong chiến lược của đối phương mà còn kích động tinh thần nghĩa quân, khiến binh lính của địch dao động. Chính nhờ sự sắc bén trong ngôn từ và sự quyết đoán trong chiến lược, quân địch dần suy yếu và phải rút lui.",
    model: "NgoHienMinh.png",
    skills: [
      {
        label: "Thạch trụ Tây Sơn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Phản Kích Thần Tốc",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Ý Chí Tây Quang",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Sơn Quân Thao Lược",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tây Quang Chiến Khí",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Đa tài",
        image: "skill-sample.png",
      },
      {
        label: "Thu Thập",
        image: "skill-sample.png",
      },
      {
        label: "Sức Mạnh",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        "Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận 'Tây Quang Phản Kích.' Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng 'thành bất khả xâm phạm' lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.",
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "21",
    name: "Ngô Trung Lập",
    level: 4,
    biography:
      "Là con trai của một thợ săn tài giỏi cộng thêm tư chất của một thiên tài bẩm sinh, Ngô Trung Lập sớm nổi danh khắp Thần Long Thành với tài nghệ bách phát bách trúng. Với vóc dáng nhanh nhẹn và đôi mắt sắc bén như chim ưng, mỗi khi ông giương cung, không một mũi tên nào rời đi mà không trúng đích. Khả năng sử dụng kiếm của ông cũng không kém phần xuất sắc, tạo nên hình tượng một chiến binh toàn diện trên chiến trường. Không chỉ là một xạ thủ kiệt xuất, Trung Lập còn là một nhà chiến lược tài ba, người đã cải tổ toàn diện tiễn thuật của cung binh Thần Long Thành. Dưới sự lãnh đạo của ông, các đội cung thủ đã được huấn luyện theo chiến pháp mới, nâng cao đáng kể khả năng chiến đấu. Chính những đội quân này đã làm nên nhiều chiến thắng oanh liệt, trở thành nỗi khiếp sợ của kẻ thù trong các trận đánh lớn. Người ta kể rằng, trong một trận chiến bảo vệ Thần Long Thành, Trung Lập đã chỉ huy đội cung binh phục kích quân địch trong một khu rừng. Với chiến thuật tinh vi và những loạt tên chính xác, ông đã biến một trận thế bất lợi thành một chiến thắng vẻ vang, khẳng định vị thế của Thần Long Thành trên chiến trường.",
    model: "NgoTrungLap.png",
    skills: [
      {
        label: "Tỏa Hồn Tiễn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Long Tiễn Đội",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tinh Tường",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Bản Năng Thợ Săn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tỏa Hồn Tiễn Trận",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cung Thủ",
        image: "skill-sample.png",
      },
      {
        label: "Đồn Trú",
        image: "skill-sample.png",
      },
      {
        label: "Kỹ Năng",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "22",
    name: "Trần Linh Chi",
    level: 4,
    biography:
      "Trần Linh Chi là con gái của một dòng dõi quý tộc nổi tiếng, nổi bật với vẻ đẹp xinh đẹp, trí tuệ sắc sảo và đặc biệt rất giỏi cung thủ. Khi trưởng thành, nàng được gả cho một vị tướng quân nổi tiếng, một người mà nàng hết lòng yêu thương. Mối tình của họ đẹp như mơ, và nàng tin rằng tình yêu giữa họ sẽ bảo vệ vững chắc đất nước và gia đình. Tuy nhiên, trong một lần vô tình phát hiện ra những lá thư bí mật của chồng gửi cho kẻ thù, nàng chợt nhận ra rằng chồng mình đang âm mưu phản bội Hỏa Phượng Thành, cấu kết với quân xâm lược để phá hoại từ bên trong. Quá đau đớn trước sự phản bội này, nàng không thể để sự yên lặng khiến mọi thứ tan vỡ. Trần Linh Chi quyết định thông báo cho các tướng lĩnh của đất nước về âm mưu của chồng, ngăn chặn kịp thời cuộc xâm lược. Bằng một cuộc phản kháng mạnh mẽ, Trần Linh Chi đã đưa Hỏa Phượng Thành khỏi sự diệt vong, đồng thời bảo vệ danh dự của bản thân và gia đình. Có giai thoại kể rằng, trong ngục từ tối tăm, do quá căm hận chồng bà đã dùng nỏ xử tử người chồng phản bội mình và Hỏa Phượng thành. Tuy nhiên tính xác thực của câu chuyện không được kiểm chứng. Về sau nàng cùng với các con của mình lui về quê sống những ngày tháng bình yên còn lại.",
    model: "TranLinhChi.png",
    skills: [
      {
        label: "Chấm Dứt Đàm Phán",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Phản Công Hiệu Quả",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Huyết Tiễn Thuật",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tiến Công Dồn Dập",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Hỏa Phụng Thần Cung Giám",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Cung thủ",
        image: "skill-sample.png",
      },
      {
        label: "Đốn trú",
        image: "skill-sample.png",
      },
      {
        label: "Kỹ Năng",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Hỏa Phượng Thành",
      description:
        "Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi 'Hỏa Phượng Thành' bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.",
      image: "hoa-phuong-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "23",
    name: "Hồ Quý Nhân",
    level: 4,
    biography:
      "Hồ Quý Nhân là một danh tướng lẫy lừng, nổi danh trong thời kỳ đầy biến động của Thần Long Thành. Sinh ra trong một gia đình quyền quý, nhưng chứng kiến cảnh loạn lạc triền miên, ông sớm bộc lộ tài năng quân sự xuất chúng và ý chí mạnh mẽ bảo vệ quê hương. Với trí tuệ sắc bén và sự kiên định, Hồ Quý Nhân đã trở thành nhân vật không thể thiếu trong công cuộc ổn định và củng cố triều chính. Trong thời kỳ nội bộ triều đình chia rẽ, Hồ Quý Nhân nhận lệnh dẹp loạn các thế lực phản nghịch. Bằng chiến lược 'dụ hòa diệt loạn,' ông không chỉ sử dụng sức mạnh quân sự mà còn khéo léo kết hợp ngoại giao, khiến nhiều lãnh chúa khuất phục mà không cần chiến tranh. Câu chuyện nổi bật nhất về ông là khi một thế lực phản loạn lớn uy hiếp kinh thành, Hồ Quý Nhân đã tiến hành kế hoạch táo bạo: thâm nhập vào lãnh địa địch, dùng tài hùng biện thuyết phục và tạo sự chia rẽ, khiến địch tự tan rã mà quân đội Thần Long không cần giao tranh.",
    model: "HoQuyNhan.png",
    skills: [
      {
        label: "Hành Quyết Công Khai",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Vệ Long Thuẫn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Hành Quân Vạn Dặm",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Trả Đòn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Bản Lĩnh Thiên Tài",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Bộ Binh",
        image: "skill-sample.png",
      },
      {
        label: "Đồn Trú",
        image: "skill-sample.png",
      },
      {
        label: "Sức Mạnh",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "24",
    name: "Trần Tuấn Kiệt",
    level: 5,
    biography:
      'Trần Tuấn Kiệt là một cung thủ thiện xạ, được mệnh danh là "Thần tiễn sơn cước." Với thân hình vạm vỡ, ánh mắt sắc như chim ưng và cây cung lớn trên vai, ông là người tiêu diệt kẻ địch từ xa trước khi chúng kịp nhận ra hiểm họa.Xuất thân từ một gia đình trung lưu, Tuấn Kiệt từ nhỏ đã bộc lộ tài năng học vấn xuất chúng và trí nhớ đáng kinh ngạc. Sau khi được chiêu mộ vào triều đình, ông nhanh chóng gây ấn tượng với các lãnh đạo bởi sự sáng tạo trong chiến lược và lòng trung thành không gì lay chuyển.Trong trận chiến bảo vệ biên giới phía Nam, khi quân địch áp đảo tiến sát thành trì, Trần Tuấn Kiệt được giao nhiệm vụ giải cứu tình hình. Chỉ trong một đêm, ông đã lập mưu kế bất ngờ: viết một bản hịch sắc bén, gửi thẳng đến tướng địch, trong đó vạch trần mưu đồ và điểm yếu của chúng. Lời văn cứng cỏi, lý lẽ đanh thép khiến quân địch hoang mang, dao động, và nhiều binh sĩ đã quay đầu bỏ trận. Lợi dụng thời cơ, ông tổ chức phản công chớp nhoáng, giành chiến thắng vẻ vang mà không cần tổn thất lớn.',
    model: "TranLinhChi.png",
    skills: [
      {
        label: "Nhất Kích Tất Sát",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Dã Nhân",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Ưng Nhãn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Thần Lực",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Chúa Sơn Lâm",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Archer",
        image: "skill-sample.png",
      },
      {
        label: "General",
        image: "skill-sample.png",
      },
      {
        label: "Skill",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Hỏa Phượng Thành",
      description:
        "Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi 'Hỏa Phượng Thành' bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.",
      image: "hoa-phuong-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "25",
    name: "Trần Ngọc Lan",
    level: 5,
    biography:
      "Trần Ngọc Lan sinh ra trong một gia đình nho sĩ ở vùng núi cao thuộc địa phận Thần Long thành, nơi đây lúc bấy giờ chịu cảnh áp bức dưới sự đô hộ của quân bạo loạn. Phải mất nhiều năm sau quân đội Thành Long mới dành được quyền kiểm soát hoàn toàn khu vực này. Từ nhỏ, Ngọc Lan đã được cha dạy chữ nghĩa và võ nghệ, đặc biệt là tài bắn cung. Với đôi mắt tinh tường, nàng sớm trở thành cung thủ xuất sắc, có thể bắn hạ mục tiêu từ khoảng cách rất xa. Nàng có thể bắn trúng đích từ khoảng cách xa mà không cần nhìn thấy rõ mục tiêu, chỉ dựa vào âm thanh và chuyển động trong gió. Khi quan đô hộ ép nàng làm thiếp và bóc lột dân làng, Ngọc Lan căm phẫn, rời quê, chiêu mộ nghĩa quân ở vùng lân cận và đề xuất sự giúp đỡ của quân đội Thành Long. Với chiến thuật phục kích và tài bắn cung, nàng cùng đội quân “Thần Tiễn” đã đánh bại quân bạo loạn, bảo vệ dân làng. Sau đó, Ngọc Lan gia nhập quân đội của Thành Long, được giao trọng trách chỉ huy và lập nhiều chiến công vang dội.",
    model: "TranNgocLan.png",
    skills: [
      {
        label: "Mũi Tên Bạc",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Chăm Chú",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tinh Anh",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Xạ Thần",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Nữ Trung Hào Kiệt",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Command",
        image: "skill-sample.png",
      },
      {
        label: "Sweeper",
        image: "skill-sample.png",
      },
      {
        label: "Support",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "26",
    name: "Lê Hoàng Dung",
    level: 5,
    biography:
      "Lê Hoàng Dung là một nữ tướng nổi danh vùng đất phía Bắc Lê hoa Thành, con gái của một gia đình quý tộc. Trong thời kì loạn lạc, khi đất nước thống nhất xưa tan rã, gia đình bà bị tàn sát, bà phải rời bỏ quê hương để đi lánh nạn. Hoàng Dung, vốn được cha dạy dỗ về chiến thuật và võ nghệ, đã thề rằng sẽ quyết tâm trả thù cho gia tộc. Cùng với em gái, bà đứng lên khởi nghĩa, lãnh đạo dân chúng chiến đấu chống lại ách thống trị của quân phản loạn ngày đó. Đội quân mà Lê Hoàng Dung lãnh đạo ngày đó, về sau đã ngày càng hùng mạnh, thành công giải phóng một vùng đất rộng lớn. Về sau vùng đất đó được đặt tên là Lê Hoa Thành. Bà được ghi nhận công lao là một trong những người thành lập nên Lê Hoa Thành. Được người dân Lê Hoa tôn kính, biết ơn.",
    model: "LeHoangDung.png",
    skills: [
      {
        label: "Kiếm Vũ",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Thiểm Kích",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Can Đảm",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Uyển Chuyển",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Chuyển Bại Thành Thắng",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Muti-Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Support",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Lê Hoa Thành",
      description:
        "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt. Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc. Một lời tiên tri cổ xưa đã nói rằng: “Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc.” Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước. Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
      image: "le-hoa-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "27",
    name: "Lê Hoàng Sĩ",
    level: 5,
    biography:
      "Lê Hoàng Sĩ là một chiến lược gia lỗi lạc, được mệnh danh là 'Trí não của Tây Quang Thành.' Với vóc dáng thư sinh, ánh mắt sắc bén và quạt lông luôn cầm trong tay, ông là người mang lại những chiến thắng lừng lẫy nhờ trí tuệ và tài thao lược. Xuất thân từ một học viện quân sự danh giá, Lê Hoàng Sĩ sớm bộc lộ tài năng xuất chúng trong việc dự đoán bước đi của đối thủ và lập mưu phản kích. Một trong những chiến công vang dội nhất của ông là trận Bình Giang, nơi ông bày binh bố trận khiến quân địch tự rơi vào vòng vây mà không mất một binh sĩ nào. Lê Hoàng Sĩ không chỉ là bậc thầy chiến thuật mà còn là biểu tượng của sự bình tĩnh và mưu trí, người luôn kiểm soát chiến trường chỉ bằng ngòi bút và cái đầu sắc bén.",
    model: "LeHoangSi.png",
    skills: [
      {
        label: "Kinh Bang Tế Thế",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Mưu Lược",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Thiên Tài",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Thần Toán",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Nhìn Xa Trông Rộng",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Multi-Talent",
        image: "skill-sample.png",
      },
      {
        label: "Gather",
        image: "skill-sample.png",
      },
      {
        label: "Offense",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Tây Quang Thành",
      description:
        "Tây Quang Thành nằm ở vùng biên giới phía tây của vương quốc, được bao quanh bởi những dãy núi hiểm trở và các con sông lớn tạo thành phòng tuyến tự nhiên. Tây Quang Thành được xây dựng như một pháo đài trọng yếu để bảo vệ vùng biên cương khỏi các cuộc xâm lược từ phương Tây. Trải qua hàng thế kỷ, nơi đây không chỉ là một trung tâm quân sự mà còn trở thành biểu tượng của sự hòa hợp và phát triển giữa các dân tộc nhờ vị trí giao thương chiến lược. Thành phố này cũng nổi tiếng với các lễ hội ánh sáng, nơi hàng ngàn đèn lồng được thắp sáng, tượng trưng cho lòng trung nghĩa và sức sống của thành. Tây Quang Thành đã từng đứng vững qua nhiều cuộc tấn công lớn, nổi bật nhất là trận 'Tây Quang Phản Kích.' Đây là thời khắc mà thành phố chứng minh được sự bất khuất và lòng đoàn kết của người dân, khiến danh tiếng 'thành bất khả xâm phạm' lan xa khắp nơi. Tây Quang Thành không chỉ là một pháo đài kiên cố mà còn là biểu tượng của lòng trung thành, ánh sáng hy vọng, và sự hòa hợp văn hóa giữa các dân tộc vùng biên cương.",
      image: "tay-quang-thanh.svg",
    },
    quantity: 0,
  },
  {
    id: "28",
    name: "Lê Mạnh Chiến",
    level: 5,
    biography:
      "Lê Mạnh Chiến là một xạ thủ huyền thoại, được biết đến như “Hắc diệu tiễn” vì những mũi tên đen kịt gieo rắc nỗi sợ hãi trên chiến trường. Với dáng người cao lớn, bộ giáp đen tuyền và ánh mắt lạnh lùng, ông là người khiến quân địch chỉ nghe danh đã run sợ. Sinh ra trong thời kỳ chiến loạn, Lê Mạnh Chiến nhanh chóng trở thành cánh tay đắc lực cho quân đội nhờ tài bắn cung tầm xa xuất thần. Ông nổi danh với chiến thuật 'mưa tên tầm thấp,' phá vỡ mọi đội hình phòng thủ của địch. Trong một trận chiến tập kích ban đêm, một mình ông tiêu diệt nửa doanh trại địch, và khiến nửa còn lại chạy trốn bỏ lại toàn bộ lều trại khí giới lương thảo. Chỉ cần nhìn những mũi tên màu đen, kẻ địch trên chiến trường đã nhận ra rằng không có bất cứ mỗi nơi nào là an toàn.",
    model: "LeManhChien.png",
    skills: [
      {
        label: "Mưa Tên Tầm Thấp",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Tên Độc",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Ám Tiễn",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Quả Cảm",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
      {
        label: "Xuyên Y Phá Giáp",
        description: "Chưa cập nhật",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        label: "Command",
        image: "skill-sample.png",
      },
      {
        label: "Siege",
        image: "skill-sample.png",
      },
      {
        label: "Offense",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        "Thần Long Thành, được xây dựng trên đỉnh một ngọn núi linh thiêng, là biểu tượng của sức mạnh và sự bảo hộ trong vương quốc. Thành được đặt tên theo truyền thuyết về Long Thần, một vị thần rồng được cho là đã bảo vệ vùng đất khỏi tai họa hàng ngàn năm trước. Với các bức tường thành được xây từ đá đen huyền bí và những ngọn tháp vươn cao chạm mây, Thần Long Thành mang vẻ uy nghi và bất khả xâm phạm. Người dân kể rằng Long Thần đã trao cho vùng đất này một viên ngọc rồng kỳ diệu – biểu tượng của sức mạnh và hòa bình. Viên ngọc được cất giữ trong lòng thành, trở thành nguồn sức mạnh bảo vệ người dân khỏi các thế lực xấu xa. Tuy nhiên, viên ngọc cũng thu hút những kẻ tham lam muốn chiếm đoạt nó để làm bá chủ thiên hạ.",
      image: "than-long-thanh.svg",
    },
    quantity: 0,
  },
];

export const PHASE_1_CHARACTER_LIST = [
  {
    id: "1",
    name: "Trần Quốc Toản",
    level: 3,
    biography: "Chiêu Văn Vương",
    model: "tran-quoc-toan.png",
    skills: [],
    legion: [],
    castle: "",
    quantity: 0,
  },
  {
    id: "2",
    name: "Trần Khánh Dư",
    level: 4,
    biography: "Nhân Huệ Vương Thiên Tử Nghĩa Nam",
    model: "tran-khanh-du.png",
    skills: [],
    legion: [],
    castle: "",
    quantity: 0,
  },
  {
    id: "3",
    name: "Công Chúa An Tư",
    level: 4,
    biography: "Thánh Tông Quí Muội",
    model: "cong-chua-an-tu.png",
    skills: [],
    legion: [],
    castle: "",
    quantity: 0,
  },
  {
    id: "4",
    name: "Phạm Ngũ Lão",
    level: 4,
    biography: "Vị tướng vĩ đại nhất trong lịch sử quân sự phong kiến Việt Nam",
    model: "pham-ngu-lao.png",
    skills: [],
    legion: [],
    castle: "",
    quantity: 0,
  },
  {
    id: "5",
    name: "Trần Thị Dung",
    level: 3,
    biography: "Linh Từ Quốc Mẫu",
    model: "tran-thi-dung.png",
    skills: [],
    legion: [],
    castle: "",
    quantity: 0,
  },
];

export const PHASE_2_CHARACTER_LIST = [
  {
    id: "6",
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
export const ALL_CHARACTER_LIST = [
  ...PHASE_1_CHARACTER_LIST,
  ...PHASE_2_CHARACTER_LIST,
];
