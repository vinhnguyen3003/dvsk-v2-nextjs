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
        name: "Sông cồn sóng động",
        description:
          "Sông cồn sóng động: Kỹ năng chủ động dùng sức mạnh nước tấn công kẻ địch",
        image: "skill-sample.png",
      },
      {
        name: "Thủy quái thần quân ",
        description:
          "Thủy quái thần quân: Triệu hồi thủy quái sông Đà hỗ trợ tấn công (Chủ động)",
        image: "skill-sample.png",
      },
      {
        name: "Môn sinh của Thần ",
        description:
          "Môn sinh của Thần: Tăng sản lượng sản xuất trong thế lực lên 20% (Bị động)",
        image: "skill-sample.png",
      },
      {
        name: "Tản Viên chi hồn ",
        description:
          "Tản Viên chi hồn: Tăng sức mạnh tấn công bộ binh lên 5%, tăng khả năng phòng thủ trước cung binh thêm 10%. Sức mạnh che chở vĩ đại đến từ Tản Viên Sơn Thánh",
        image: "skill-sample.png",
      },
      {
        name: "Chủ soát kỳ nhân ",
        description:
          "Chủ soái kỳ nhân: Tăng chỉ số binh đoàn Kỳ Nhân lên 25% (Bị động)",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        name: "Bộ binh",
        image: "skill-sample.png",
      },
      {
        name: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        name: "Kỳ nhân binh",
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
      "Ngô Thành sinh ra trong một gia đình nghèo khó. Năm lên 6, bố mẹ cậu cùng nhau từ giã cõi trần. Ngô Thành được nhận nuôi bởi một vị tướng quân đã già sống ẩn dật trong núi Tản. Ngay từ thuở nhỏ, cậu đã bộc lộ niềm yêu thích của mình với đánh trận và điều binh khiển tướng. Sau khi biết được điều đó, cha nuôi của cậu dốc lòng dạy dỗ mười năm, truyền hết cho cậu mọi tài học và kinh nghiệm chiến trường. Năm mười sáu tuổi, Ngô Thành từ biệt cha nuôi, theo nhập Tây Quang Thành. Chàng lập được nhiều chiến công hiển hách, trở thành cánh tay đắc lực của thành chủ. Thế nhưng công trạng nổi trội của chàng cũng kéo theo lòng thù ghét từ phía kẻ địch. Những kẻ thù của Ngô Thành đã tìm về nơi chàng sinh ra và bắt giết cha nuôi của chàng. Thành chủ tính tình yếu đuối, muốn tránh nặng tìm nhẹ, bỏ qua điều này khiến Ngô Thành uất hận trong lòng. Về sau trong nội loạn, thành chủ bị ngộ sát, Ngô Thành được quần chúng tôn lên làm lãnh đạo mới. Chàng vận dụng hết mọi sở học dẹp nội loạn trong thành, điều chỉnh lại quân đội, chỉ huy họ tác chiến thắng lợi ở những nơi điều kiện hiểm nghèo nhất, giành được rất nhiều tin yêu của dân chúng. Ngô Thành bảo vệ thành trăm năm bình an, trở thành hộ thần trong lòng người dân. Sự công minh, chí công vô tư của chàng trở thành mẫu mực của một vị lãnh đạo mà người đời sau lưu truyền ngợi ca.",
    model: "TranThuDo.png",
    skills: [
      {
        name: "Thiên tài chỉ huy",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        name: "Mài sắt thành kim",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        name: "Túc trí đa mưu",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        name: "Nội bất xuất ngoại bất nhập",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        name: "Minh chủ vô song",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        name: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        name: "Cung binh",
        image: "skill-sample.png",
      },
      {
        name: "Bộ binh",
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
    id: "3",
    name: "Ngô Lực",
    level: 4,
    biography:
      "Có một truyền thuyết về đứa trẻ sinh ra trong ngọn lửa, trên tay cầm một sợi lông phượng dài lộng lẫy, sau này lớn lên sẽ trở thành một nhân vật vĩ đại cứu vớt người dân khỏi địa ngục lửa. Thế nhưng, lời sấm này chỉ mang lại cho đứa trẻ toàn sự bất hạnh. Khi thành chủ Hỏa Phượng Thành nghe được tin này đã cho rằng đứa trẻ sinh ra để thay thế mình, ông ta đã tìm giết hết những đứa nhỏ dưới 1 tuổi trong thành Hỏa Phượng. Ngô Lực, đứa trẻ trong truyền thuyết được mẹ mình giấu đi, lén mang ra khỏi thành, lang bạt lớn lên trong sa mạc khô cằn và bị tôi luyện suốt mười tám năm bởi cái nóng của dung nham trong khu mỏ pha lê. Tâm tư trong suốt, tính tình lương thiện, trời sinh thần lực, sinh mệnh bất diệt. Ngô Lực với trái tim nhân ái đã hi sinh thân mình cứu những người thợ mỏ thoát khỏi một vụ sập hầm diện rộng, sau đó thức tỉnh huyết mạch phượng hoàng, đạt được năng lượng sinh mệnh vô hạn và trí tuệ thần minh. Về sau, Ngô Lực trở lại Hỏa Phượng Thành. Chàng thanh trừng u nhọt, giải quyết khó khăn, trừng phạt tội ác của thành chủ và trở thành người lãnh đạo tối cao của Hỏa Phượng Thành, đúng như lời sấm truyền từng nói.",
    model: "TranQuocToan.png",
    skills: [
      {
        name: "Ngọn lửa sinh mệnh",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        name: "Thiêu đối sinh mệnh",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        name: "Khiên dung nham",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        name: "Khéo tay hay làm",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        name: "Kẻ báo thù",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        name: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        name: "Cung binh",
        image: "skill-sample.png",
      },
      {
        name: "Hỏa pháo",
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
        name: "Ngọn lửa sinh mệnh",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        name: "Thiêu đối sinh mệnh",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        name: "Khiên dung nham",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        name: "Khéo tay hay làm",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        name: "Kẻ báo thù",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        name: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        name: "Cung binh",
        image: "skill-sample.png",
      },
      {
        name: "Hỏa pháo",
        image: "skill-sample.png",
      },
    ],
    castle: {
      name: "Thần Long Thành",
      description:
        'Thần Long Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm. Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa – sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất. Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên, và từ đó linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố. Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham, những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa. Văn hóa Hỏa Phượng Thành gắn liền với sự mạnh mẽ, ý chí vươn lên từ nghịch cảnh. Lễ hội Phượng Hoàng Tái Sinh là sự kiện quan trọng nhất trong năm, khi người dân thắp sáng hàng ngàn ngọn lửa và trình diễn điệu múa Phượng Hoàng để tôn vinh sự sống và hy vọng.',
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
        name: "Ngọn lửa sinh mệnh",
        description: "Tăng 25% sức mạnh cho đội quân dưới trướng",
        image: "skill-sample.png",
      },
      {
        name: "Thiêu đối sinh mệnh",
        description:
          "Trí tuệ như sao sáng, học tập không ngừng nghỉ, giảm thời gian nghiên cứu khoa kỹ 10% ",
        image: "skill-sample.png",
      },
      {
        name: "Khiên dung nham",
        description:
          "Tăng 10% chỉ số binh đoàn khi tác chiến tại các địa hình đặc biệt.",
        image: "skill-sample.png",
      },
      {
        name: "Khéo tay hay làm",
        description:
          "Trong tình trạng không có binh đoàn bị phái ra khỏi thành, phòng thủ toàn thành tăng 30%",
        image: "skill-sample.png",
      },
      {
        name: "Kẻ báo thù",
        description:
          "Sức mạnh của một vị minh quân, tăng mọi chỉ số sản xuất và giảm thời gian khoa kỹ thêm 10%",
        image: "skill-sample.png",
      },
    ],
    legion: [
      {
        name: "Kỵ binh",
        image: "skill-sample.png",
      },
      {
        name: "Cung binh",
        image: "skill-sample.png",
      },
      {
        name: "Hỏa pháo",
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
];
