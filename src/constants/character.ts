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
    biography: ["Chiêu Văn Vương"],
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
    biography: ["Nhân Huệ Vương Thiên Tử Nghĩa Nam"],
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
    biography: ["Thánh Tông Quí Muội"],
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
    biography: [
      "Vị tướng vĩ đại nhất trong lịch sử quân sự phong kiến Việt Nam",
    ],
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
    biography: ["Linh Từ Quốc Mẫu"],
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
    biography: [
      "Ngô Lực sinh ra trong Hỏa Luyện Tộc, một trong năm dòng tộc trụ cột của Hỏa Phượng Thành. Cha ông, Ngô Khánh, trưởng tộc và bậc thầy luyện kim lừng danh, nắm giữ bí quyết rèn thép đỏ truyền đời. Tài nghệ xuất chúng cùng phẩm hạnh chính trực đã đưa ông trở thành bậc được người người kính trọng, nhưng cũng đồng thời khiến ông trở thành chướng ngại trong mắt những kẻ nuôi mộng quyền lực.",
      "Biến cố nghiệt ngã ập đến khi Ngô Lực mới vừa tròn mười sáu tuổi. Những thế lực ngấm ngầm ghen tỵ và mưu toan chiếm đoạt quyền lực đã hạ lệnh ám sát Ngô Khánh ngay tại xưởng rèn. Cùng lúc đó, Ngô Lực bị bắt giam trong hầm mỏ sâu thẳm nơi khai thác quặng thép đỏ. Kẻ thù bắt cậu làm con tin, đồng thời khống chế mẹ và em gái nhằm buộc cậu phải phục vụ. Dưới sức ép nặng nề đó, Ngô Lực buộc phải sử dụng kỹ thuật luyện kim cha truyền để chế tạo vũ khí cho phe phản tộc, trong lòng vẫn luôn nung nấu ngọn lửa báo thù và ý chí giải phóng gia đình.",
      "Dù bị giam hãm, Ngô Lực lén thu thập quặng vụn và khoáng chất từ mỏ. Ông khai thác sức nóng tự nhiên từ các khe địa nhiệt và vận dụng kỹ thuật luyện kim cổ xưa, kết hợp với hơi nóng núi lửa, thầm lặng tôi luyện cây Hỏa Thiên Kích, thanh kích dài mảnh mai, sắc bén và bền chắc, trở thành biểu tượng của sự bền bỉ và tinh hoa nghề rèn truyền đời.",
      "Cơ hội thoát thân đến vào một đêm động đất mạnh làm sập nhiều hầm mỏ, dòng dung nham tràn lan khiến hệ thống canh gác rối loạn. Trong hỗn loạn ấy, Ngô Lực vượt qua các khe nứt dưới lòng đất, thoát khỏi sự giam giữ và trà trộn vào đoàn thương nhân rời khỏi vùng biên.",
      "Sau khi trở về tự do, Ngô Lực tạm thời rút lui, chọn cách ẩn mình một thời gian trong các vùng núi hoang sơ của cao nguyên Liệt Diệm. Tại đây, ông tìm đến những bậc lão luyện binh pháp, những danh tướng già từng kinh qua nhiều trận mạc nhưng đã lui về núi rừng để tu dưỡng. Dưới sự dẫn dắt của họ, Ngô Lực lĩnh hội tinh hoa chiến thuật và nghệ thuật chỉ huy quân đội, học cách vận dụng địa hình hiểm trở và khí hậu khắc nghiệt làm lợi thế trong chiến đấu.",
      "Thời gian ẩn tu ấy vừa là giai đoạn trau dồi kỹ năng quân sự, vừa giúp ông rèn luyện tâm trí, củng cố ý chí và tinh thần bất khuất. Chính nhờ những bài học quý giá này, Ngô Lực trở nên xuất sắc hơn cả về nghệ thuật chiến tranh lẫn tinh thần lãnh đạo, sẵn sàng đối mặt với những thử thách phía trước.",
      "Ngay sau khi rời khỏi chốn ẩn tu, Ngô Lực đã một mình đột kích và phá hủy Lò Đen Tam Tầng, lò luyện vũ khí khổng lồ nằm giữa thung lũng núi lửa tắt, nơi hàng trăm thợ rèn bị ép lao động cực nhọc cho phe phản tộc.",
      "Ngô Lực cải trang thành thương nhân, thận trọng nghiên cứu hệ thống phòng thủ. Vào một đêm tối không trăng, ông lẻn vào hệ thống ống khói cũ kỹ của lò, sử dụng thuốc nổ tự chế để phá hủy bộ ròng rọc kéo quặng. Khi lính canh dồn hết lực lượng chữa cháy, ông nhanh chóng phá tung cổng sắt, giải thoát toàn bộ thợ rèn. Trước khi rút lui, ông mở van gió khiến ngọn lửa trong lò bùng cháy dữ dội, thiêu rụi toàn bộ khung thép bên trong. Sáng hôm sau, chỉ còn lại đống tro tàn và những bức tường đá nghiêng ngả, không một thanh vũ khí nào thoát khỏi nơi đó.Danh tiếng của người thợ rèn cùng cây kích sắc bén lan rộng khắp vùng. Nhiều trai tráng cảm phục tìm đến gia nhập. Từ nhóm nhỏ những người đấu tranh cho công lý, Ngô Lực dần dựng nên một đội quân kỷ luật, thiện chiến, am hiểu từng khe núi, hốc đá của Hồng Diệm; họ chiến đấu hiệu quả, bảo vệ dân thường như người thân, đồng thời tổ chức các chiến dịch tập kích, cắt đứt tuyến tiếp tế của kẻ thù.",
      "Chiến dịch Pháo đài Hỏa Tùng",
      "Khi thời cơ chín muồi, Ngô Lực phát động chiến dịch tấn công Pháo đài Hỏa Tùng, thành lũy kiên cố nhất của phe phản tộc, án ngữ giữa hai vách núi dựng đứng.",
      "Ông chia quân thành ba mũi:",
      "Tiên phong: dụ chủ lực địch rời khỏi cổng thành.",
      "Tập kích sườn: leo dốc đá trong đêm để chiếm các ụ nỏ trên cao.",
      "Chủ lực: do chính Ngô Lực dẫn đầu, sử dụng xe bọc gỗ phá cổng, lao thẳng vào trung tâm.",
      "Trận chiến kéo dài ba ngày liên tục. Quân Ngô Lực thay đổi chiến thuật linh hoạt, tận dụng địa hình hiểm trở để khép vòng vây, cắt đứt đường tiếp viện. Đêm cuối, Ngô Lực xông vào đại sảnh, tung đòn chí mạng hạ gục thủ lĩnh phản tộc, khiến tàn quân tan rã.",
      "Sáng hôm sau, lá cờ đỏ của Hỏa Phượng Thành tung bay trên pháo đài. Ngô Lực từ chối mọi tước vị, tái lập Hội Đồng Hỏa Tộc, hàn gắn vết nứt giữa các dòng họ. Trong lễ Phượng Niết Bàn, ông chỉ nói:",
      "“Máu ta đã hòa vào đất đỏ Hồng Diệm. Nhưng tương lai sẽ thuộc về những thế hệ không còn xiềng xích.”",
      "Từ đó, Ngô Lực trở thành biểu tượng của ý chí Hỏa Luyện Tộc, ngọn lửa âm ỉ nhưng bất diệt, dẫn dắt Hỏa Phượng Thành bước vào kỷ nguyên đoàn kết và thịnh vượng.",
    ],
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
    biography: [
      "Trần Nghĩa Lộ sinh ra giữa vùng lưng núi khô cằn, nơi mùa khô gió thổi khiến cây cỏ khô quắt lại, mùa mưa thì đất hóa bùn lầy lún sâu quá đầu gối. Cha mẹ mất sớm do một trận lũ quét, ông dựa vào sức mình mà sống, đôi tay sớm chai sạn vì phá đá, đốn gỗ, cuốc đất. Thân hình vạm vỡ, rắn chắc như đá tạc, vai rộng, giọng nói vang như trống làng.",
      "Tuổi mười tám, sau một vụ tranh chấp đất làm nương nhưng không nhận được phán quyết công bằng, Nghĩa Lộ tức giận, đấm vào cây cột cả giữa đình làng, làm sập cả mái đình. Không chịu cúi đầu chịu phạt, ông bỏ làng, men theo những con đường mòn đến vùng rừng sâu. Ở đó, ông gặp đám sơn tặc thổ phỉ, những kẻ biết dùng tới nắm đấm và độ liều mạng để kiếm ăn. Chúng định cướp đồ trên người, sau đó bắt ông bán làm nô lệ. Nhưng, một tên vừa lao lên, đã bị Nghĩa Lộ túm cổ, ném thẳng ra gốc cây, gục tại chỗ. Thấy thế, đám sơn tặc co rúm lại, rối rít xin tha, rồi lại mời Nghĩa Lộ tới sơn trại làm khách. Khi đã cơm no rượu say, chén anh chén chú, chúng biết được câu chuyện của Nghĩa Lộ. Nhận thấy ông có thần lực hơn người, chúng suy tôn ông lên làm Trại Chủ, lấy tên làm Sơn Thần Bang. Lại thấy ông chưa có binh khí cầm tay, liền tìm tới đại sư rèn của Luyện Võ Đường, bỏ hết vốn liếng để rèn cho ông một kiện thần binh - một thanh đại chùy, nặng 88 cân, mỗi lần giáng xuống, âm thanh va chạm tựa tiếng sấm rền.",
      "Một ngày mưa bão tháng bảy, trong lúc Sơn Thần Bang đang ăn mừng chiến lợi phẩm, khi vừa cướp được những món lễ vật đắt tiền của đoàn xe quan tri phủ, thì ở đằng xa xa, lấp loáng hình bóng chiến kỳ Thần Long thành xuất hiện dưới chân núi, càn quét đám sơn tặc thổ phỉ trong vùng. Trận chiến kéo dài suốt một ngày một đêm, đất nền xung quanh sạt xuống từng mảng dưới sức nện của cây đại chùy trong tay Nghĩa Lộ. Ông dũng mãnh, một tay vung chùy, một tay túm cổ đám lính, quẳng ra ngoài. Quan binh không cách nào tiếp cận được. Nhưng đám huynh đệ của ông thì không thế, đa số đều bị quan binh tiêu diệt và bắt sống. Nhận thấy thế cục đã định, ông buông chùy, chỉ mong quan binh tha cho một đường sống.",
      "Sau khi điều tra kĩ lưỡng, quan Tổng binh thấy đám sơn tặc này chưa từng hạ sát dân lành, tuy là cướp của nhưng vẫn thường hay dựng lán phát cháo, phát gạo cho dân lành. Nhận ra, chúng cũng chỉ là những người dân lành, do không còn kế sinh nhai, mới phải lên núi làm cướp. Thế là ông ra lệnh dẫn đám này về thành, chờ cuối mùa thu, đưa ra quan ải phòng thủ biên cương. Lại nhận thấy Nghĩa Lộ dũng mãnh hơn người, có thần lực trời ban, tâm địa thiện lương, bèn sinh lòng ngưỡng mộ người tài, muốn chiêu an ông về phục vụ trong quân đội.",
      "Nghĩa Lộ nhập ngũ khi tuổi đã ngoài hai mươi bốn, nhưng với sự trung hậu, hào sảng và thần lực bạt sơn, ông nhanh chóng trở thành trụ cột quân đội. Mỗi khi kẻ thù kéo đến cổng thành, ông luôn đứng đầu chiến tuyến, chỉ vung một, hai nhát chùy, quân giặc đã kinh hồn bạt vía. Ông đứng sừng sững trước toàn quân, tựa như vị Hộ Pháp được Thiên Giới phái xuống, trấn giữ Thần Long Thành ngàn năm phồn thịnh.",
    ],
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
    biography: [
      "Ở vùng thượng nguồn phía đông bắc Lê Hoa Thành, có một ngọn thác hùng vĩ mang tên Bạch Liên. Nước từ vách đá cao đổ xuống như dải lụa trắng, suốt bốn mùa tung bọt trắng xóa, vang vọng khắp núi rừng. Gần nơi ấy, nép mình bên triền núi, một ngôi nhà nhỏ bình dị là chốn sinh ra và lớn lên của Trần Ngọc Lan.",
      "Ngọc Lan sinh ra trong một gia đình nông dân bình thường giữa vùng đồng ruộng trù phú của Lê Hoa Thành. Từ thuở thiếu thời, cô đã bộc lộ năng khiếu khác thường với cung tên: chỉ cần một cành tre uốn cong và vài sợi dây gai, cô có thể bắn trúng chiếc lá đang rơi chao nghiêng trong gió trước khi nó chạm đất. Cha cô, Trần Phúc, từng là một người lính cung thủ của triều đình, nổi tiếng với đôi mắt tinh tường và đường tên chính xác. Trong một trận giao tranh khốc liệt, ông bị thương ở vai, mất khả năng tiếp tục chiến đấu nên trở về quê làm ruộng. Nhận ra ở con gái mình cùng sự nhạy bén với gió và tầm mắt chuẩn xác như từng có nơi bản thân, ông đã tự tay đẽo một cây cung gỗ lê chắc chắn, vừa vặn với tầm tay con, rồi gợi ý cô thử sức ở kỳ tuyển mộ cung thủ của Lê Hoa Thành.",
      "Ban đầu, Ngọc Lan chỉ xem kỳ tuyển mộ như một dịp thử sức, chẳng mấy hy vọng vào kết quả, bởi xung quanh là hàng chục cung thủ lão luyện và nàng lại là nữ nhân, điều vốn hiếm thấy trong quân ngũ. Thế nhưng, khi bước vào buổi sát hạch, nàng đã khiến các quan tuyển sững sờ: liên tiếp 10 phát tên đều trúng hồng tâm ở khoảng cách xa, dù gió núi đổi hướng bất ngờ. Chưa dừng lại, Ngọc Lan còn khiến người xem kinh ngạc khi chỉ dựa vào tiếng lá xào xạc sau tấm bình phong để đoán vị trí mục tiêu ẩn và bắn trúng ngay tâm điểm. Chính sự bình tĩnh, đôi mắt tinh anh và phản xạ bẩm sinh ấy đã đưa nàng vào thẳng doanh trại cung binh, một vinh dự hiếm hoi với nữ nhân đương thời.",
      "Trong thời gian huấn luyện, Ngọc Lan nhanh chóng trở thành gương mặt nổi bật nhờ sự kỷ luật nghiêm ngặt và tinh thần quan sát tỉ mỉ. Nàng miệt mài rèn luyện từng đường tên, đồng thời tiếp thu binh pháp và chiến thuật đặc thù của cung binh, ghi nhớ từng chi tiết về gió, địa hình và cách phối hợp đội hình. Nhờ khả năng ứng biến nhanh trong các buổi diễn tập và liên tiếp đạt thành tích xuất sắc trong những bài kiểm tra khắc nghiệt, Ngọc Lan đã được tin tưởng giao quyền chỉ huy một nhóm cung binh tinh nhuệ, chuyên thực hiện các nhiệm vụ ở những vùng rừng núi hiểm trở, thác đá dữ dội, nơi đòi hỏi cả sự dũng cảm lẫn mưu lược bậc thầy.",
      "Cơ hội lớn đến khi một đội quân phản loạn từ vùng biên thùy tiến đánh dọc sông Bạch Liên, định chiếm vị trí chiến lược ngay gần ngọn thác. Địa hình hiểm trở khiến bộ binh khó triển khai, nên Ngọc Lan và đội cung binh được lệnh giữ vững bờ tây.",
      "Dưới tiếng gầm của thác nước, cô ra lệnh bắn theo nhịp “nghe – đoán – thả” để mũi tên hòa vào tiếng nước, khiến kẻ địch không kịp nhận ra hướng tấn công. Trong một khoảnh khắc hiểm hóc, cô rút mũi tên bạc đã chuẩn bị từ trước, kéo cung căng hết cỡ và bắn xuyên thẳng qua hai kẻ địch đang cưỡi chung một chiến mã, hạ gục hai kẻ địch trong một phát duy nhất, cảnh tượng khiến toàn doanh trại sửng sốt trước sự chuẩn xác và sức mạnh của nữ cung thủ.",
      "Trong trận chiến ấy, Ngọc Lan dùng mũi tên bạc do chính thợ rèn Lê Hoa Thành chế tác, loại tên có âm thanh xé gió đặc biệt. Kẻ thù vừa nghe thấy tiếng rít đã bị trúng tên, hoang mang không biết mũi tên đến từ đâu. Đội quân phản loạn tan vỡ ngay tại bờ thác, và từ đó, cái tên “Thần Tiễn Phi Âm” gắn liền với Ngọc Lan, truyền khắp thành trì.",
      "Nhờ chiến công hiển hách, cô được phong hàm tướng lĩnh cung binh, trở thành một trong những người bảo vệ chủ lực của Lê Hoa Thành, nơi tiếng thác Bạch Liên vẫn ngày ngày ngân vang, như nhắc lại truyền thuyết về nữ tướng bách phát bách trúng ấy.",
    ],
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
    biography: [
      "Lê Hoàng Dung sinh ra tại vùng đất Cao Bình, phía Tây Lê Hoa Thành, nơi những thung lũng hẹp giữa dãy Bạch Mộc Sơn che chắn gió bão và sương mù thường giăng phủ vào buổi sớm. Gia tộc nàng sở hữu một dinh thự kiên cố xây bằng đá trắng và gỗ mun quý, nằm bên bờ sông Thanh Lưu, nơi dòng nước trong vắt uốn lượn quanh khu vườn lê và các ao nuôi cá. Xung quanh là rừng cây và những đồi núi thấp, nơi nàng học cách quan sát địa hình, nhận biết lối đi bí mật và các điểm thuận lợi cho chiến thuật. Tại đây, nàng được học võ nghệ và binh pháp từ các võ sư trong vùng, đồng thời trải qua những chuyến đi săn, khảo sát rừng núi cùng gia tộc, giúp phát triển trí nhạy bén và khả năng đánh giá tình huống nhanh chóng.",
      "Cùng em gái Lê Hoàng Nguyệt, nàng lớn lên trong nhịp sống an lành của quý tộc nhưng luôn nuôi trong lòng niềm quan tâm sâu sắc tới dân chúng và công lý, sẵn sàng đối mặt với những bất công khi nhìn thấy người yếu bị áp bức.",
      "Khi Lê Hoa Thành lâm nguy, quân ngoại xâm từ phương Bắc kéo đến, chiếm giữ các vùng ngoại ô và đàn áp dân chúng, triều đình lúng túng trước sức ép liên tiếp, Lê Hoàng Dung cùng em gái quyết định đứng lên khởi nghĩa. Nàng đi qua từng xóm nghèo, thăm hỏi dân chúng, lắng nghe nỗi khổ và nỗi sợ hãi của họ, từ đó hình thành kế hoạch tập hợp lực lượng. Nàng tập hợp dân nghèo, thợ rèn và những binh sĩ nghỉ hưu thành một lực lượng tự phát, truyền cho họ niềm tin, dạy họ kỹ năng sinh tồn và chiến đấu, biến những người bình thường thành một tập thể mạnh mẽ. Thậm chí, nàng còn tổ chức các buổi diễn tập ban đêm, dưới ánh trăng và tiếng gió, để rèn luyện khả năng ẩn nấp, phản công bất ngờ và phối hợp nhóm, khiến kẻ địch không kịp lường trước.",
      "Trận chiến quyết định diễn ra tại Bình Thạch Lộ, phía Bắc Lê Hoa Thành, nơi địa hình hiểm trở với những con đường mòn quanh co, sông suối và đồi núi che chở. Ban đầu, quân của Lê Hoàng Dung gặp bất lợi nghiêm trọng: kẻ địch đông, áp đảo, chặn tuyến tiếp tế, và dân quân còn hoang mang. Tuy nhiên, nàng bình tĩnh quan sát, khéo léo dẫn dắt mọi người khai thác các lối đi bí mật, tận dụng địa hình che chở để đánh lạc hướng và bọc vòng các tuyến địch.",
      "Giữa trận hỗn loạn, sự thông minh, quả cảm và quyết đoán của Lê Hoàng Dung trở thành điểm tựa vững chắc cho dân quân. Từ những khe núi hẹp, bến sông ngoằn ngoèo, đến các dãy đồi nhỏ, nàng dẫn dân và binh sĩ vượt qua hiểm nguy, bất ngờ phục kích, quét tan những nhóm lính tiên phong. Từ thế bại ban đầu, bằng chiến thuật linh hoạt và nhãn quan chiến trường sắc bén, nàng xoay chuyển tình thế, giải cứu tuyến tiếp tế, bảo vệ dân chúng, và khởi nguồn cho tinh thần kháng chiến của toàn bộ Lê Hoa Thành.",
      "Chiến thắng tại Bình Thạch Lộ đưa Lê Hoàng Dung lên hàng tướng lĩnh, được mọi người tôn xưng “Mẫu Thống Lê Hoa”, nữ kiệt lãnh đạo quân dân bảo vệ thành trì. Nàng trở thành biểu tượng của lòng quả cảm, trí tuệ và tinh thần đoàn kết, gắn liền với Lê Hoa Thành. Danh hiệu không chỉ là vinh dự, mà còn là lời nhắc về một nữ tướng biết lật ngược tình thế bằng sự dũng cảm, quyết tâm và khả năng lãnh đạo xuất sắc, trở thành linh hồn tinh thần của toàn thành, truyền cảm hứng cho các thế hệ kế tiếp.",
    ],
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
    biography: [
      "Trong ký ức của dân Tây Quang, hình ảnh quen thuộc nhất về Lê Hoàng Sĩ không phải là tiếng vó ngựa hay , mà là bóng một người đàn ông khoác áo trường sam đen, tay cầm quạt lông trắng. Chiếc quạt ấy không bao giờ rời khỏi ông — khi khép lại, nó như lưỡi dao ẩn mình; khi mở ra, nó vẽ nên cả sống chết trên chiến trường.",
      "Lê Hoàng Sĩ vốn là con trai cả của một lão tướng triều Đại An, người từng dạy ông từ binh pháp cho đến kế sách quy phục nhân tâm. Năm mười bốn tuổi, ông đứng giữa quảng trường phủ Tây Quang, chứng kiến cha bị xử trảm vì bị quy tội mưu phản, sau khi đã hết giá trị lợi dụng. Lưỡi đao hạ xuống, tiếng gươm chém vào xương vang lên khô khốc; máu bắn tới dưới chân ông. Khi đó, Hoàng Sĩ không khóc, chỉ nắm chặt cây quạt lông mà cha để lại, rồi lặng lẽ quay lưng. Từ giây phút ấy, ông hạ quyết tâm, không trở thành quân cờ trong tay ai, mà bản thân trở thành một kỳ thủ, nhân gian chỉ xứng nằm trong lòng bàn tay mình.",
      "Những năm sau, ông đã thể hiện rõ sự quyết tâm đó. Ban ngày, ông ẩn mình trong thư viện phủ, nghiền ngẫm sách binh pháp từ đông tới tây, từ cổ chí kim. Ban đêm, ông tự dựng mô hình trận địa từ sỏi đá và củi khô, rồi một mình diễn tập tới sáng. Lời cha nuôi từng nói vẫn văng vẳng: “Thắng, không phải là khi con giết được nhiều kẻ địch, mà là bỏ ra cái giá nhỏ nhất, khiến quân giặc chịu tổn thất lớn nhất.”",
      "Trận Bình Giang là lần đầu thiên hạ biết đến tên Lê Hoàng Sĩ. Quân địch đông gấp ba, đóng chốt ở bờ bắc. Ông cho quân lui binh, cử một đoàn tử sĩ trà trộn vào trong quân doanh chúng, ám sát những tướng chỉ huy, đốt quân lương, tạo nên sự nghi kỵ trong quân đội. Lặp đi lặp lại như thế, đến đêm thứ bảy, giữa cơn mưa lớn, quân địch rút kiếm tàn sát lẫn nhau vì tin rằng kẻ bên cạnh là phản bội. Sáng hôm sau, mặt sông đỏ ngầu, xác trôi lềnh bềnh. Lê Hoàng Sĩ chỉ đứng từ đồi xa, quạt lông mở ra, mắt nhìn xuống như kẻ vừa đặt xong một quân cờ. Ông làm đúng như lời cha dặn, chỉ bằng cái giá nhỏ nhất, khiến chúng trả cái giá lớn nhất.",
      "Tàn nhẫn? Có. Nhưng dân Tây Quang vẫn tôn kính ông. Họ nhớ trận Hạ Châu, khi ông cho phá đập ngăn lũ để nhấn chìm quân xâm lược — dù biết nước cũng sẽ cuốn trôi cả vụ mùa năm ấy. “Mất một mùa lúa, giữ trăm mùa yên” — lời ông khiến kẻ oán người thương, nhưng không ai phủ nhận kế sách đó đã cứu hàng vạn mạng sống.",
      "Người ta đồn rằng, mỗi khi Lê Hoàng Sĩ khép quạt, trời đất tối sầm lại; khi ông mở quạt, gió cũng vì thế mà đổi chiều. Có lẽ đó chỉ là lời kể thêu dệt, nhưng ai từng đối đầu đều biết: khi chiếc quạt ấy động, chiến trường sẽ đổi sắc. Và dù ở giữa sa trường hay trong yến tiệc, ông vẫn để quạt che nửa khuôn mặt — như thể luôn giấu đi một phần tâm trí mà không ai được phép thấy.",
      "Lê Hoàng Sĩ không tìm kiếm chiến thắng để được ca tụng như những vị anh hùng. Đó chỉ là sự hứng thú của một kỳ thủ, người coi thiên binh vạn mã chỉ là những con cờ trong tay mình. Bởi với ông, trí tuệ là vũ khí sắc bén nhất, và cái quạt lông kia… chính là lưỡi kiếm không bao giờ rỉ máu.",
    ],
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
    biography: [
      "Ở phía đông nam của cao nguyên Thạch Hồng Sơn, nơi những vách đá đỏ rực sừng sững giữa biển mây và tiếng núi gầm vang vọng từ lòng đất, có một bản làng cổ tên Thạch Yên. Đây là vùng đất khắc nghiệt: mùa khô thì tro bụi núi lửa phủ trắng cả mái nhà, mùa mưa thì sương dày đặc đến nỗi không thấy nổi bàn tay mình.",
      "Gia đình Trần Linh Chi thuộc tộc Hỏa Tế, một nhánh dân tộc giữ trọng trách duy trì nghi lễ thờ phụng thần núi và các lễ hiến tế cổ truyền. Cha mẹ nàng là thầy pháp, thông thạo kinh văn cổ, am hiểu tập tục và các nghi thức linh thiêng của vùng. Nhờ đó, từ nhỏ Linh Chi đã được học chữ để đọc kinh văn, sao chép các bài tế lễ.",
      "Thế nhưng, con đường nàng đi lại rẽ sang hướng khác. Người chú ruột Trần Tấn, là một thợ săn lão luyện, nổi tiếng khắp vùng với tài chế tạo và sử dụng nỏ. Khác với cha mẹ muốn nàng tiếp nối nghiệp thầy pháp, Trần Tấn nhận ra đôi mắt sắc bén và khả năng phản xạ nhanh nhạy của cháu gái. Ngay từ khi Linh Chi vừa biết cầm cung, ông đã đưa nàng theo các chuyến săn xuyên rừng, dạy cách lần theo dấu vết con mồi, cách đo khoảng cách chỉ bằng bóng nắng, và đặc biệt là nghệ thuật “đi cùng gió”,  để tiếng bước chân hòa lẫn vào tiếng lá xào xạc, mũi tên lao đi như bóng chim biến mất trong trời chiều.",
      "Quá trình huấn luyện từ người chú",
      "Trong suốt 10 năm, Linh Chi trải qua những buổi tập khắc nghiệt:",
      "Săn đơn độc: Chỉ mang theo nỏ, vài mũi tên và dao găm, nàng phải sống một tuần trong rừng, tự săn mồi và tránh thú dữ.",
      "Bắn trong điều kiện bất lợi: Tập bắn khi gió xoáy, trong sương mù, hoặc từ các tư thế khó như treo mình trên vách đá.",
      "Chế tạo nỏ và tiễn: Học cách lựa chọn gỗ, căng dây, cân bằng lực bắn, và mài mũi tên sao cho xuyên được cả tấm khiên gỗ.",
      "Kỹ năng của nàng dần vượt qua cả người chú. Dân bản gọi nàng là “Mắt Ưng Thạch Yên”, người chưa từng bắn trượt con mồi.",
      "Năm Linh Chi vừa tròn 20 tuổi, khi trở về từ chuyến săn dài ngày, nàng phát hiện bản Thạch Yên đã bị loạn quân xâm chiếm, bắt dân làng làm nô dịch để khai thác mỏ khoáng dưới chân núi. Nhờ đi săn xa, nàng tránh được vòng vây kẻ địch. Nhớ lời dặn của chú: “Muốn cứu người, trước hết phải chặt đứt đầu rắn”, Linh Chi men theo đường hầm bỏ hoang vốn là mạch dẫn khí nóng cũ của núi lửa. Lách qua những khe đá bỏng rát, nàng tiếp cận từ phía trên doanh trại địch. Ba phát nỏ, ba mạng thủ lĩnh ngã xuống: tên cầm cờ hiệu, kẻ chỉ huy xung phong và gã thống lĩnh. Quân địch hỗn loạn, tháo chạy trong đêm mưa gió.",
      "Chiến tích này vang tới tai Lữ Hạo Dương, tướng quân trấn giữ Hỏa Phượng Thành, người chuyên huấn luyện đội Hỏa Ảnh, đơn vị tinh nhuệ chuyên đột kích trong hang động và khe núi. Nhận thấy tài năng hiếm có, ông đích thân tới Thạch Yên mời nàng gia nhập.",
      "Quá trình huấn luyện dưới Lữ Hạo Dương",
      "Tại Hỏa Phượng Thành, Linh Chi bước vào giai đoạn huấn luyện mới, khắc nghiệt hơn gấp bội:",
      "Chiến thuật ẩn – xuất – biến: Học cách phối hợp nhóm nhỏ, tấn công rồi rút lui trước khi địch kịp phản ứng.",
      "Tận dụng địa hình núi lửa: Sử dụng khói tro, gió nóng, và tiếng nổ nhỏ từ các hốc khí để gây nhiễu loạn.",
      "Bẫy và mồi: Giăng bẫy bằng dây cáp, chông gỗ, bẫy nỏ tự động trong các khe núi hẹp.",
      "Liên lạc bí mật: Sáng tạo ám hiệu bằng âm thanh nỏ bắn vào đá hoặc khắc dấu hiệu nhỏ trên vách.",
      "Chỉ sau hai năm, nàng trở thành chỉ huy đội Hỏa Ảnh, mũi tên sắc nhất của Hỏa Phượng Thành.",
      "Khi loạn quân Lưu Viễn đưa ba trăm viện binh tiến sâu vào vùng núi Tro Xám, Trần Linh Chi đã sớm đoán được đường đi của chúng. Nàng chọn khe núi Hắc Nhai , nơi những vách đá giòn cất giữ lớp tro nguội hàng trăm năm làm chiến trường. Một toán quân nhỏ được lệnh giả vờ thất thế, vừa giao tranh vừa rút, khéo léo dẫn địch lọt hẳn vào lòng khe. Khi tín hiệu bí mật vang lên, những bọc thuốc cháy giấu trong kẽ đá đồng loạt phát nổ, khiến đá vụn và tro bụi ập xuống như cơn bão, nuốt chửng ánh sáng và hơi thở của kẻ thù. Trong màn mù xám đặc quánh, đội Hỏa Ảnh di chuyển như những cái bóng, từng mũi nỏ và lưỡi dao găm tìm đến mục tiêu không sai một nhịp. Tiếng kêu gào của quân Lưu Viễn bị gió núi xé nát, trôi vào khoảng không mịt mờ. Chỉ trong khoảnh khắc, hơn hai trăm quân địch đã gục ngã. Khi làn tro dần lắng xuống, trận chiến đã hoàn toàn kết thúc. Đội quân Hỏa Ảnh của Trần Linh Chi vẫn sừng sững trên đỉnh khe núi Hắc Nhai, uy thế của họ khiến phần còn lại của quân địch hoảng loạn, vỡ trận và tháo chạy. Kẻ sống sót thì hoảng loạn, còn lại chỉ là một thảm cảnh đổ nát. Từ ấy, chiến tích ấy được ghi vào sử sách với tên “Khói Tro Xám”, và Trần Linh Chi mang danh người biến thiên nhiên thành lưỡi gươm và tan biến trước khi kẻ thù kịp nhận ra mình đã thất bại.",
    ],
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
    biography: [
      "Ngày xưa, tại vùng biên giới giáp Thần Long Thành, khói lửa binh đao triền miên, có hai anh em họ Hồ, cầm kiếm xông pha nơi trận mạc. Người anh, Hồ Quý Nhân, trầm tĩnh, sử dụng thanh trường kiếm. Người em, Hồ Quý Nghĩa, nhanh nhẹn như bóng chớp với đoản kiếm ngắn. Họ tung hoành khắp chiến trường với thứ kiếm thuật xuất quỷ nhập thần, tựa hai vầng trăng song hành: một tròn, một khuyết, che chở lẫn nhau, không gì lay chuyển.",
      "Hôm đó, trong khi đang đi tuần tại vùng biên giới giáp núi Thiên Đỉnh, tiểu đội của hai anh em bị tập kích bất ngờ. Chỉ với số quân ít ỏi này, là không thể chống cự, cả tiểu đội đề xuất cần mở đường máu để một người đi cầu cứu viện binh. Hồ Quý Nghĩa là người được chọn bởi thân pháp như tia chớp. Nhưng không ngờ, quân địch đã có chuẩn bị trước, liền phái năm sát thủ đuổi theo Quý Nghĩa. Nhận ra đứa em của mình gặp nguy hiểm, Quý Nhân liều chết xông ra. Tới nơi, thấy đứa em của mình nằm sõng soài dưới đất, thanh đoản kiếm ghim sâu vào ngực, còn năm tên sát thủ đứng xung quanh đó, cười nói hả hê. Chúng nói bằng thứ tiếng kì lạ, nhưng vẻ mặt bỡn cợt, khinh miệt thì lộ rõ. Thấy Quý Nhân tới, chúng chỉ nhếc mép, không để tâm vào mắt, ra hiệu cho một tên trong số chúng lên để giải quyết nốt con kiến trước mặt. Hắn lao tới Quý Nhân như con sói đói gặp mồi.",
      "Xoẹt - thanh kiếm vung lên, thủ cấp rơi xuống lăn lông lốc dưới đất. Quý Nhân đứng đó, mặt không biến sắc, thu kiếm về. Lúc này, chàng bốc bừng bừng sát khí, chỉ muốn băm vằm lũ ác đảng này. Bốn tên còn lại, thấy rằng chàng không phải hạng xoàng, bên đồng loạt xông lên. Vết chém, vết cứa chằng chịt, dao găm còn đang cắm trên vai, nhưng chàng không quan tâm. Mỗi lần vung kiếm, đều nhắm vào tử huyệt, từng tên, từng tên ngã gục xuống đất. Càn quét một trận, trên người đã ướt đẫm máu của kẻ thù hòa lẫn với màu của bản thân, lúc này Quý Nhân tiến đến bên người em của mình, ôm trầm lấy thân thể đã lạnh ngắt ấy, rống lên tiếng khóc ai oán. Nhưng, thân còn mang trọng trách, không thể ở lại mai táng cho em. Chàng bèn cởi tấm áo nay đã thấm ướt máu, rút thanh đoản kiếm ở ngực ra, khóc rằng:",
      "“Nghĩa à, anh có lỗi với em khi để em nằm tạm nơi rừng thiêng nước độc. Nhưng, thân mang trọng trách, anh cần đi cầu cứu viện binh, cầu cho đồng đội một đường sống. Em sống khôn thác thiêng, phù hộ cho anh đến kịp, em nhé. Vạn sự xong xuôi, anh sẽ quay về an táng, tạ tội với em...”",
      "Khấn xong, thân ảnh ấy lao đi như con thiêu thân, hướng về phía Thần Long Thành, mắt ngấn lệ. Viện binh nhận tin, lập tức đi chi viện, viên chỉ huy khuyên ông nên ở lại dưỡng thương, nhưng ông không chịu. Ông muốn chính tay mình, tiễn sạch những kẻ đó xuống dưới bồi tội với Quý Nghĩa. Đến nơi, tiểu đội đã rút về tử thủ ở một cái hang đá. Viện binh lao tới đám giặc như mãnh hổ, còn Quý Nhân như cặp nanh hổ, cắn xé điên loạn. Giết đến đỏ mắt, khi hạ sát xong tên cuối cùng, ông ngã quỵ xuống, khóc rống lên  như một đứa trẻ. Hối hận vì không cản em khi tách ra, căm phẫn, oán trách về sự ra đi của Quý Nghĩa. Không ai biết, lúc này Quý Nhân vụn vỡ, cay đắng đến nhường nào, chỉ biết nhìn về đầy thương cảm. Sau đó, Quý Nhân tìm tới nơi em trai đã nằm xuống. Khi đến nơi, ông bất ngờ khi không thấy em mình, chỉ thấy một ụm đất tại chỗ đó do mối, kiến đùn lên. Biết là điềm lành, nên Quý Nhân để em nằm lại tại đó, lập bài vị, quanh năm thờ phụng.",
      "Từ sau trận chiến đó, Quý Nhân thường được thấy đứng một mình vào những đêm trăng, hai thanh kiếm cắm xuống đất, bóng ông đổ thành hai vệt dài song song, miệng luôn lẩm bẩm, như đang trò chuyện cùng ai đó. Từ một kiếm sĩ theo Nhất Kiếm Phái, ông chuyển sang dùng song kiếm - một thanh trường kiếm vốn có, và thanh đoản kiểm của Quý Nghĩa, như thể linh hồn em trai vẫn kề vai bên mình. Từ đó, họ gọi ông là Song Nguyệt Chi Kiếm, để nhắc cho hậu bối  về thứ kiếm pháp biến ảo, lại siêu phàm thoát tục như ánh trăng.",
    ],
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
    biography: [
      "Lê Quang Khải từng là kiếm tướng thân cận dưới triều Minh Triệu, chỉ huy Cấm Vệ Thần Kiếm, lực lượng tinh nhuệ bảo vệ hoàng cung và hoàng thất. Ông nổi tiếng với kiếm pháp không hoa mỹ nhưng tuyệt đối hiệu quả: ra chiêu nhanh, gọn, dứt khoát, từng nhát kiếm đều nhằm kết thúc giao tranh trong khoảnh khắc. Nhiều năm chinh chiến ở biên giới phía Bắc, rồi trấn thủ Tây Xuyên giữa mùa loạn, ông luôn giữ vững nguyên tắc: “Kiếm không để múa, kiếm là để kết thúc chiến loạn.”",
      "Biến cố ập đến khi ông ba mươi tám tuổi. Trong một chuyến hộ tống sứ giả từ biên giới về kinh, ông không ngờ trong đoàn lại có kẻ bị tình nghi là gián điệp. Khi họ vừa vào kinh, thái tử bị ám sát ngay tại cổng hoàng cung. Các phe phái chính trị lập tức lợi dụng biến cố để thanh trừng những tướng lĩnh trung lập. Lê Quang Khải bị vu cáo “mở đường cho gián điệp” và “thông đồng với phản tặc”. Những nhân chứng giả, lời khai bịa đặt đã đóng chặt mọi đường bào chữa. Ông bị cách chức, tịch thu toàn bộ gia sản và buộc phải rời kinh thành trong vòng bảy ngày. Không chống cự, ông chỉ mang theo thanh kiếm tổ truyền, rời đi cùng một lời thề lạnh lùng: “Kẻ dùng quyền để diệt người ngay, ắt có ngày bị chính dân trảm đầu.”",
      "Sau ngày đó, Lê Quang Khải biến mất khỏi mọi ghi chép của sử sách. Mười năm lang bạt, ông sống như một người vô danh: đi qua những vùng đất xa xôi, làm thuê, săn bắn, dạy võ cho dân làng, tránh xa mọi tranh đoạt quyền lực. Nhưng ánh mắt ông vẫn luôn quan sát thời cuộc, và đôi tay chưa từng rời kiếm.",
      "Mười năm sau, cao nguyên Hồng Diệm chìm trong hỗn loạn. Các thế lực ngoại biên tranh giành mỏ khoáng sản, đánh thẳng vào Hỏa Phượng Thành, một thành phố nằm trên mạch núi lửa, do Hội Đồng Hỏa Tộc quản lý. Tháp canh bị đốt, hầm địa nhiệt rơi vào tay địch, quân phòng vệ kiệt quệ, Hỏa Vệ Tộc, lực lượng bảo hộ truyền thống, đã suy yếu từ lâu, không còn đủ sức giữ thành. Trong khói tro mù mịt, Lê Quang Khải xuất hiện.",
      "Ông được nhận ra bởi một nhóm thương nhân Hồng Diệm, những người từng được ông cứu khỏi toán cướp trên đường một năm trước. Trong lúc tình hình tuyệt vọng, họ đưa ông đến gặp trưởng lão Hội Đồng. Không còn lựa chọn, Hội Đồng giao cho ông quyền chỉ huy dân binh, phần lớn là thợ mỏ, phu gánh, thương buôn, chưa từng ra chiến trận.",
      "Chỉ trong năm ngày ngắn ngủi, ông huấn luyện cấp tốc: dạy họ dựng công sự tạm bằng đá bazan, bố trí bẫy dầu và đá nóng, tập bắn cung ở cự ly gần. Ông tự mình khảo sát Tháp Hỏa Giác, phát hiện hệ thống dẫn dung nham cũ bị bỏ hoang. Dưới sự chỉ đạo của ông, dân binh khôi phục van đá, nối chúng với hầm dầu, biến thành bẫy nhiệt tử địa. Các trạm cao được bố trí pháo đá do thợ rèn địa phương cải tiến, sẵn sàng nã vào đội hình địch.",
      "Ngày đầu giao tranh, ông ra lệnh để loạn quân áp sát, rồi bất ngờ mở van dung nham, trút luồng lửa đỏ rực xuống lối tiến, đốt rụi hàng chục tên trong chớp mắt. Cung thủ dân binh bắn từ các cầu treo, nhắm vào tên chỉ huy để làm rối loạn đội hình. Khi địch vòng sang cổng phụ, ông dẫn một đội nhỏ phá vòng vây, giải cứu nhóm dân thường bị kẹt, tay kiếm vừa chém vừa điều binh, mỗi động tác đều chính xác như đã tính toán từ trước.",
      "Ngày thứ ba, loạn quân dồn toàn lực tấn công tháp. Lê Quang Khải cho phóng liên tiếp pháo đá, tạo màn khói bụi che khuất tầm nhìn, rồi dẫn hai mươi dân binh đánh thọc sườn, hạ gục tên thủ lĩnh. Địch mất đầu, đội hình tan vỡ, bỏ lại toàn bộ khí giới và tháo chạy. Sau ba ngày ba đêm, Tháp Hỏa Giác vẫn đứng vững, và chiến thắng ấy cứu cả Hỏa Phượng Thành.",
      "Từ đó, dân Hồng Diệm gọi ông là Người Ngoại Tộc Cầm Lửa. Hội Đồng trao cho ông quyền tái lập Hỏa Vệ Tộc và toàn quyền tái thiết phòng thủ. Dưới tay ông, tháp phòng ngự được dựng bằng đá bazan đen, cầu treo gia cố bằng thép đỏ rèn từ lò địa nhiệt, hầm ngầm mở rộng thành mê cung sinh tử cho bất cứ kẻ xâm nhập nào. Thanh kiếm ông dùng, Huyết Diệm, được rèn từ thép núi lửa pha đá đỏ Hồng Diệm, lưỡi kiếm ánh than hồng, khi vung để lại vệt sáng nóng bỏng xé ngang không khí. Dân tin rằng, chỉ những ai mang trong tim chính nghĩa mới có thể khiến Huyết Diệm phát hỏa.",
      "Ông chưa từng quay lại triều đình. Khi sứ thần tìm đến, ông chỉ nói: “Triều đình có thể quên dân, nhưng ta thì không.”",
      "Nhiều năm sau, khi loạn tướng Nam Phí, kẻ từng phản bội và đẩy ông vào vòng lao lý, dẫn quân đánh vào Hỏa Phượng Thành, Lê Quang Khải một mình đón đánh tại Cầu Lửa Vân, cây cầu treo trên dòng dung nham sôi sục.",
      "Cuộc giao tranh quyết liệt diễn ra dưới ánh lửa đỏ rực và tiếng gió rít xé tai. Hai người lao vào nhau từng đòn hiểm hóc, kiếm pháp của Lê Quang Khải nhanh gọn, sắc bén, trong khi Nam Phí dùng sức mạnh và sự tàn nhẫn áp đảo. Trận đấu kéo dài đến mức cả hai đều kiệt sức.",
      "Nhận thấy không thể kéo dài trận đấu và sợ kẻ thù tiếp viện, Lê Quang Khải quyết định phá vỡ thế trận bằng cách chém gãy trụ cầu. Cây cầu lung lay, đổ sập, cuốn theo cả hai xuống dòng dung nham đỏ lửa bên dưới.",
      "Trong làn khói và ngọn lửa bốc cao, bóng dáng Lê Quang Khải biến mất, để lại câu chuyện về người anh hùng cuối cùng bảo vệ biên cương bằng thanh kiếm và lòng chính nghĩa.",
      "Từ đó, người dân chỉ còn truyền nhau câu chuyện về Vị khách giữa lòng lửa, người dùng kiếm để bảo vệ công lý, ngay cả khi phải đánh đổi mạng sống của chính mình.",
    ],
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
    biography: [
      "Lý Minh Uy sinh ra ở vùng ngoại thành Lê Hoa, nơi những ngọn đồi thấp và rừng hoa lê ôm lấy những con đường mòn quanh co. Ngay từ thuở niên thiếu, ông đã tỏ ra khác biệt. Đôi tay linh hoạt, đôi mắt tinh tường, và lòng kiên nhẫn giúp ông nhận ra những sơ hở nhỏ nhất trong chuyển động của bạn bè và vật thể xung quanh. Gia đình không có truyền thống võ thuật, nhưng trong nhà treo một thanh kiếm cũ, món quà từ một thương nhân qua đường. Lần đầu cầm kiếm, Lý Minh Uy đã mê mẩn kỹ thuật và nhịp điệu của từng đường kiếm, và kể từ đó, niềm khao khát vượt qua mọi giới hạn bắt đầu bén rễ trong lòng.",
      "Tuổi trẻ của ông là chuỗi thử thách không ngừng. Ông leo đồi, băng rừng, bơi qua các khe suối, trèo qua vách đá dựng đứng, đi trên những con đường mòn quanh co mà ít ai dám đặt chân. Mỗi bước đi, mỗi cú nhảy đều trở thành bài học về cân bằng, nhãn quan và phản xạ. Ông thử thách bản thân bằng cách đấu với những võ sĩ lớn tuổi hơn, luyện tập kiếm thuật dưới mưa gió, và học cách biến địa hình thành lợi thế chiến đấu. Chính sự kiên trì và tham vọng không giới hạn đã giúp Lý Minh Uy nhanh chóng nổi bật giữa những đồng trang lứa.",
      "Khi gia nhập quân ngũ Lê Hoa Thành, Lý Minh Uy chứng tỏ tài năng vượt bậc. Ông vừa học binh pháp, vừa cải tiến kỹ thuật cá nhân: mỗi cú chém, mỗi bước chân đều được ông tối ưu hóa, kết hợp nhịp thở, lực chân và tốc độ tay để tạo ra uy lực tối đa. Trận đánh nào có ông xuất hiện cũng in dấu ấn riêng: phá vòng vây, bảo vệ tuyến tiếp tế, đánh lui quân xâm lược đông gấp đôi quân mình. Sự chính xác và uy lực trong từng đường kiếm khiến đồng đội kính phục, kẻ thù khiếp sợ. Nhưng Lý Minh Uy luôn khắt khe với bản thân và đồng đội, không bao giờ hài lòng với thành tích hiện tại; tham vọng chinh phục những thử thách lớn hơn luôn thôi thúc ông.",
      "Khi tuổi đã cao, triều đình giữ ông lại để đào tạo tân binh. Trong doanh trại, tiếng kiếm vang khắp sân tập, từng bước đi, từng cú đánh được ông chỉ dẫn tỉ mỉ. Ông dạy binh lính cách tận dụng địa hình, phối hợp chiến thuật, đọc tình huống như đọc một bàn cờ, đồng thời truyền cho họ ý chí không khuất phục. Nhưng trong lòng ông, khát vọng chinh phục vẫn không nguôi. Thành trì và danh vọng chỉ là bước đệm cho những mục tiêu lớn hơn.",
      "Cuối cùng, Lý Minh Uy quyết định rời Lê Hoa Thành. Ông mang theo thanh kiếm cũ, bước ra khỏi thành, tìm đến những vùng đất chưa được khai phá, nơi thử thách chờ đón, nơi sinh tồn dựa vào trí tuệ, kỹ năng và bản lĩnh. Khác với những tướng lĩnh gắn bó với danh hiệu và quyền lực, ông ham muốn chiến thắng những đối thủ thực sự xứng tầm, bất kể họ là kẻ thù hay đồng hành, thiện hay ác, giàu kinh nghiệm hay bí ẩn. Mỗi trận đấu là cơ hội để chứng minh bản thân, để cảm nhận nhịp điệu của thanh kiếm và sức mạnh của chiến thuật, và để tìm kiếm danh vọng vượt ra ngoài mọi lời tán dương hay huy chương.",
      "Trong những năm lang bạt, ông đối mặt với địch thủ đầy mưu lược, những kiếm sĩ lão luyện, cường nhân khắp bốn phương; bão tố, núi cao, khe sâu cũng trở thành phần của thử thách. Lý Minh Uy tìm cách biến bất lợi thành lợi thế nhờ kỹ thuật kiếm thuật tinh xảo và chiến thuật nhạy bén. Không một trận đấu nào ông không rút ra bài học, không một đối thủ nào khiến ông thôi khao khát vươn tới chiến thắng tuyệt đối. Danh vọng, chiến thắng, và sự vượt trội là mục tiêu, là lửa thử thách thắp lên trong tim người kiếm sĩ và Lý Minh Uy đi khắp nơi để thỏa mãn niềm đam mê ấy, không bao giờ dừng bước.",
      "Danh hiệu Kiếm Hoa Bất Bại không chỉ gắn với thanh kiếm uy lực, mà còn là biểu tượng của tinh thần tham vọng không ngừng, sự khéo léo trong kỹ thuật và chiến thuật, cùng khả năng biến mọi thử thách thành cơ hội để trưởng thành và chiến thắng. Lý Minh Uy trở thành hình mẫu của một kiếm sĩ toàn diện: thông minh, dũng cảm, không khuất phục, và luôn khát khao vượt qua giới hạn của bản thân.",
    ],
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
    biography: [
      "Tây Quang Thành bị giặc vây kín, bốn bề nguy nan, tiếp viện chưa kịp tới, từng hồi trống dồn vang vọng như đếm ngược thời gian. Bên trong thành, tường gạch sứt mẻ, không khí căng như dây đàn, các tướng lĩnh và hào trưởng tranh luận kịch liệt. Mọi kế sách đều bế tắc trước sức ép của đội quân phản loạn đông gấp bội. Lúc ấy, một mưu kế hiểm được đưa ra – dâng một tiểu thư con nhà quyền quí lên với mục đích hòa thân, đồng thời giả vờ xin hàng, mong muốn được kết thành đồng minh với quân giặc, nhằm kéo dài thời gian phòng bị. Không ai dám nhận, bởi ai cũng hiểu đó là con đường thập tử vô sinh.",
      "Giữa bầu không khí nặng trĩu, Lý An Tư – con gái út của một hào trưởng – lặng lẽ bước lên. Nàng cúi chào các bậc trưởng bối, giọng run run, nhưng đôi bàn tay siết chặt, ánh mắt cương quyết:",
      "“Phận làm nữ nhi, con vốn lực bất tòng tâm khi thành ta bị vây hãm. Nay, các bô lão, các bậc tiền bối đã soi đường chỉ lối ra kế sách này, con ngại gì không đi. Nếu một thân này có thể đổi được dù chỉ là một khắc cho ba quân chuẩn bị, con cũng an lòng!”",
      "Sáng hôm sau, nàng khoác bộ y phục đỏ thắm như tân nương, mái tóc vấn cao, đoản kiếm bọc lụa giắt bên hông. Cánh cổng thành mở ra, nàng một mình đi về phía doanh trại giặc, phía sau là ánh mắt nghẹn ngào của quân dân, cùng với tiếng nấc của mẹ nàng. Cha nàng, mắt cũng ngấn lệ, chỉ gầm lên với ba quân: “Các ngươi hãy nhìn rõ, nhìn rõ hình bóng nhỏ bé của con gái ta. Chỉ vì ta lực bất tòng tâm, nên không có cách nào, phải đẩy con ta vào miệng cọp. Hỡi ba quân, tích cực chuẩn bị quân trang, chuẩn bị sẵn sàng chờ thời cơ chín muồi. Vì một tương lai, không còn ai phải chịu cảnh lực bất tòng tâm này như ta!”. Tiếng trống, tiếng kèn báo hỷ dồn vang theo bước chân , tựa như tín hiệu bí mật cho toàn thành lập tức gia cố tường lũy, chuẩn bị thế phản công.",
      "Trong trại địch, An Tư không tỏ vẻ hoảng loạn. Nàng khéo léo đòi hỏi những nghi thức rườm rà, những sính lễ phức tạp, viện cớ phong tục quê hương để buộc chúng trì hoãn ngày nhập thành, nhận quyền. Từng ngày trôi qua, thế giặc chậm lại, còn trong thành, từng mũi tên, từng thùng dầu sôi, từng bó tre vót nhọn đã sẵn sàng.",
      "Rồi một đêm, tin báo bí mật đến tay nàng: kế nghi binh đã thành, quân Tây Quang sẽ xuất kích ngay rạng sáng. Nhưng cũng lúc đó, địch phát hiện mình bị lừa. Cơn giận dữ biến thành sự tàn bạo – chúng định làm nhục nàng để rửa hận. An Tư rút đoản kiếm, chống trả đến cùng, khiến nhiều kẻ bị thương. Và khi biết mình không thể thoát, nàng thẳng tay kết liễu đời mình, để thân không rơi vào tay giặc.",
      "Sau đó, Tây Quang thành dành thắng lợi. Khi binh lính tiến đến doanh trại giặc, không ai thấy hình bóng An Tư đâu. Họ chỉ thấy dưới nền đất trong lều của tên chỉ huy, hình bóng của thanh đoản kiếm quen thuộc đó nằm dưới đất, lưỡi kiếm còn đỏ thẫm màu máu",
      "Về sau, dân chúng Tây Quang lập miếu thờ ngay bên cổng nam – nơi nàng ra đi trong bộ y phục đỏ thắm. Trên bàn thờ, đoản kiếm bọc lụa vẫn đặt trang trọng, như chứng tích của một con người đã biến chính mình thành mồi nhử, dành giật một tia sự sống cho cả thành trì. Từ đó, tên nàng khắc vào ký ức dân gian như ngọn đèn không tắt về sự trung trinh, trí dũng của phụ nữ Tây Quang.",
    ],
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
    biography: [
      "Sinh ra tại khu Chợ Hỏa Tụ, trung tâm giao thương sầm uất bậc nhất của Hỏa Phượng Thành, Lý Phượng lớn lên giữa sắc đỏ rực của đá hồng ngọc, ánh vàng rực rỡ của đồng thau mới mài, và mùi hương cay nồng của quế rừng hòa quyện với làn hơi nóng bốc lên từ các khe địa nhiệt. Cha mẹ nàng là thương nhân lữ hành lừng danh, chuyên buôn bán đá quý, hương liệu và các loại vải hiếm từ khắp vùng.",
      "Tuổi thơ của nàng không bị bao phủ bởi tiếng búa nện vào đe hay những tia lửa bắn tung từ lò luyện, mà bởi nhịp vó ngựa đều đặn trên nền đá bazan và tiếng chuông lục lạc leng keng từ những đoàn xe thương hồ. Mỗi chuyến đi, nàng lại cùng cha mẹ vượt qua những cây cầu treo nối giữa các tháp đá, băng qua các đường mòn uốn quanh vách núi, len lỏi qua sương mù dày đặc của cao nguyên Hồng Diệm. Từ đó, nàng thuộc lòng từng khúc cua, từng vách đá in dấu chim phượng, từng bến nước mát lạnh bên khe núi.",
      "Biến loạn ập đến vào một mùa đông đỏ lửa. Một đoàn quân cát cứ càn quét tuyến thương lộ, cha mẹ nàng mất tích giữa hỗn loạn. Đoàn xe hàng bị thiêu rụi, chỉ còn Lý Phượng sống sót, lạc đến khu ngoại ô nghèo của Lê Hoa Thành. Nơi đó, nàng trở thành kẻ làm thuê, gánh vác những công việc nặng nhọc: khuân đá ở bến, đẩy quặng cho lò rèn, bưng nước cho thợ rèn.",
      "Chính tại xưởng rèn Lạc Diên, giữa mùi than cháy và tiếng búa nện chan chát, nàng lặng lẽ nuôi trong mình một niềm say mê lạ lùng. Mỗi khi chủ tiệm ngủ gật, Lý Phượng lại mượn thanh kiếm treo tường, bắt chước những đường kiếm mà nàng nhìn thấy từ doanh trại bộ binh gần đó. Không ai dạy, nhưng đôi mắt từng quen đo đạc đường buôn giúp nàng đọc được nhịp chuyển, ước lượng khoảng cách và phản xạ như một bản năng.",
      "Một đêm mưa, giặc loạn bất ngờ ập vào khu chợ ngoại ô. Người chạy tán loạn, quân thủ thành chưa kịp ứng cứu. Giữa ánh đuốc và tiếng thép va nhau, một bóng người lao ra từ lò rèn, đó là Lý Phượng. Thanh kiếm mượn vội, cùng những đường kiếm học lỏm, biến nàng thành cơn gió lửa quét qua những kẻ cướp. Không chỉ đánh lui đám giặc, nàng còn tổ chức người dân dựng chướng ngại và cứu những người bị kẹt trong kho cháy. Sau trận đó, chỉ huy doanh trại bộ binh đích thân tìm gặp nàng. Không giấy tờ hộ tịch, không gia tộc, nhưng bản lĩnh và sự nhanh trí đã cho nàng một vị trí chính thức trong quân ngũ. Lý Phượng không chỉ luyện kiếm, nàng còn áp dụng trí nhớ đường sá và nhãn quan thương nhân để dẫn quân bọc đánh theo những lối tắt mà chỉ dân lữ hành mới biết.",
      "Trận chiến làm nên tên tuổi nàng diễn ra ở Bình Than Lộ, khi quân phản loạn chặn tuyến tiếp tế của Lê Hoa Thành. Bằng một kế tập kích từ đường mòn ven sông, nơi mà ngay cả bản đồ quân sự cũng bỏ quên, nàng dẫn đội cảm tử phá vòng vây, cứu cả đoàn quân khỏi cảnh đói khát. Từ đó, Lý Phượng được phong tướng, hiệu “Kiệt Nữ Lê Hoa”, dù nàng không mang giọt máu nào của vùng đất ấy.",
      "Nhưng với Lý Phượng, danh hiệu chỉ là tro tàn sau ngọn lửa chiến trận. Thứ nàng giữ mãi trong tim vẫn là lời cha từng nói khi còn rong ruổi trên đường buôn:",
      "Một lưỡi kiếm không chỉ để chém, mà để mở lối cho người khác đi qua.",
    ],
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
