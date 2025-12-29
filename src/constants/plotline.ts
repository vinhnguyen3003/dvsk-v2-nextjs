/* eslint-disable max-lines */
import { CastleName } from "@/types/character";
import { GET_STATIC_IMAGE_URL } from "./commons";
import { PlotSection } from "@/components/pages/plotlines/features/plotline-descriptions/PlotSectionRenderer";

export interface PlotLineItem {
  id: CastleName;
  logo: string;
  name: string;
  background: string;
  backgroundDetail: string;
  titleContent: string;
  sections: PlotSection[];
}

export const PLOT_LINE_LIST: PlotLineItem[] = [
  {
    id: CastleName.TayQuangThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh.svg`,
    name: "Tây Quang",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/tay-quang-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/tay-quang-bg-sm.png`,
    titleContent: "Tây Quang Thành: Biểu Tượng Vùng Biên Cương",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: "terrain",
        title: "Vị trí địa lý và địa thế",
        variant: "primary",
        columns: 2,
        content: [
          "Tây Quang Thành tọa lạc tại vùng biên giới phía tây Đại An quốc, nằm trong lòng thung lũng hiểm trở nơi rừng Tùng Bạch giao thoa với dãy núi Ngưu Vĩ và dòng sông Mê Xuyên uốn lượn. Thung lũng này được bao quanh bởi những vách đá dựng đứng, chỉ có ba lối vào chính: Ải Tùng Quan về phía đông, Đèo Ngưu Vĩ về phía nam, và Cửa Mê Xuyên về phía bắc. Địa thế “một phu đương quan, vạn phu mạc mở” khiến nơi đây trở thành cửa ngõ chiến lược ngăn cách Đại An với các bộ tộc du mục phương Tây.",
        ],
      },

      {
        tab: "terrain",
        title: "Thời kỳ Thái Tổ",
        columns: 1,
        content: [
          "Dưới triều Thái Tổ, sau khi ổn định các thế lực địa phương, triều đình nhận ra tầm quan trọng của vùng đất này. Năm Thái Tổ thứ 12, hoàng triều ra chiếu dựng thành, lấy tên “Tây Quang” - “ánh sáng chiếu rọi phương Tây”, ý nói về sứ mệnh không chỉ bảo vệ biên cương mà còn khai hóa, giáo hóa với muôn dân phương ngoại.",
          "Việc xây dựng kéo dài ba năm, huy động dân phu từ các phủ huyện lân cận. Tường thành bằng đá sa thạch địa phương, cao ba trượng, dày một trượng hai, gồm hai lớp tường với hệ thống thoát nước tinh xảo.",
        ],
      },
      {
        tab: "terrain",
        title: "Giai đoạn phát triển",
        columns: 1,
        content: [
          "Ban đầu chỉ là đồn trú quân sự với khoảng 800 binh lính, Tây Quang dần thu hút dân cư định cư. Chính sách “tùy tục nhi trị” (theo phong tục mà trị) của triều đình khiến các dân tộc bản địa - người Túc ở thượng lưu sông Mê Xuyên, người Lạp trên các sườn núi Ngưu Vĩ, và người Chiêu Lan trong rừng Tùng Bạch - dần chấp nhận sự hiện diện của chính quyền trung ương.",
          "Người Kinh di cư đến chủ yếu là thương gia, thủ công nghiệp và quan lại, hình thành khu phố Kinh Bang ở trung tâm. Các dân tộc bản địa sinh sống tại các phường riêng: phường Túc Đường (chuyên về thủy sản, thương mại và vận tải sông nước), phường Lạp Sơn (khoáng sản, các loại quặng, nhân sâm), phường Chiêu Phố (khai thác gỗ và thảo dược).",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: "society",
        title: "Hệ thống Viện Đồng Tộc",
        columns: 1,
        content: [
          "Sau trận chiến lịch sử chống liên quân Lạc Khương vào năm Thánh Tông thứ 18, triều đình thành lập “Viện Đồng Tộc” - một cơ quan đặc biệt chỉ có tại Tây Quang. Viện do một Đồng tri là 1 viên quan từ Ngũ Phẩm trở lên, kết hợp với bốn Phó tri đại diện cho bốn dân tộc: Kinh, Túc, Lạp, Chiêu Lan.",
          "Các quyết định lớn phải được thông qua “Hội nghị Tứ tộc”, tổ chức vào mỗi ngày sóc vọng (mùng 1 và 15 âm lịch). Điều này tạo nên một mô hình quản lý độc đáo, vừa duy trì quyền uy trung ương vừa tôn trọng tự chủ của các cộng đồng.",
        ],
      },

      {
        tab: "society",
        title: "Kinh tế và thương mại",
        columns: 1,
        content: [
          "Tây Quang trở thành trung tâm trao đổi giữa vùng nông nghiệp phía đông và các vùng du mục phía tây. Chợ Tứ Tộc họp vào các ngày 3, 8, 13, 18, 23, 28 âm lịch, buôn bán từ lúa gạo, vải lụa đến ngựa, cừu, thảo dược quý hiếm.",
          "Đặc sản nổi tiếng của Tây Quang là “tằm Túc” (loại tằm đặc biệt của người Túc nuôi bằng những lá dâu mọc ven sông Mê Xuyên), “Sâm Kim Ngưu” (người Lạp khai thác ở bên sườn núi Ngưu Vĩ), và “tinh dầu Chiêu” ( được người Chiêu Lan chiết xuất từ các loài thực vật rừng Tùng Bạch).",
        ],
      },

      {
        tab: "society",
        title: "Lễ hội Quang Minh",
        columns: 2,
        variant: "normal",
        content: [
          "Lễ hội Quang Minh bắt nguồn từ truyền thống thờ cúng tổ tiên của người Túc, kết hợp với tín ngưỡng thờ Thành hoàng thành của người Kinh. Theo truyền thuyết, trong đêm rằm tháng Chín năm đầu tiên thành được dựng, một ánh sáng kỳ lạ xuất hiện trên sông Mê Xuyên, báo hiệu sự bình an cho vùng đất.",
          "Từ đầu tháng Chín, mỗi gia đình làm ít nhất một đèn lồng mang hoa văn dân tộc: người Kinh vẽ rồng phượng, người Túc họa sóng nước, người Lạp khắc núi đá, người Chiêu Lan trang trí lá cây và thú rừng.",
          "Đêm rằm, dân chúng tụ hội bên bến Quang Minh thả đèn theo thứ tự: gia đình có người nhập ngũ, cặp đôi mới cưới, gia đình có người cao tuổi và cuối cùng là trẻ em, gửi gắm ước nguyện bình an, hạnh phúc và học hành tiến bộ.",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: "borderGuard",
        title: "Bối cảnh xung đột",
        columns: 1,
        content: [
          "Năm Thánh Tông thứ 18, liên minh các bộ tộc Lạc Khương từ phía tây tràn qua biên giới, nhằm chiếm đoạt con đường giao thương và nguồn nước từ sông Mê Xuyên. Cuộc tấn công diễn ra vào mùa đông, khi sông Mê Xuyên cạn, thuận lợi cho kỵ binh thảo nguyên.",
        ],
      },

      {
        tab: "borderGuard",
        title: "Chiến thuật phòng thủ",
        columns: 1,
        content: [
          "Tri Huyện Tây Quang lúc bấy giờ là Nguyễn Trọng Đính, hiểu rõ tính cách từng dân tộc. Ông áp dụng chiến thuật “tứ tộc liên hoàn”:",
          "Người Kinh giữ tường thành chính, sử dụng hỏa khí",
          "Người Túc phụ trách thủy chiến",
          "Người Lạp vận chuyển quân lương",
          "Người Chiêu Lan làm nhiệm vụ trinh sát, mai phục trong rừng",
        ],
      },

      {
        tab: "borderGuard",
        title: "Kết quả",
        columns: 1,
        content: [
          "Sau 40 ngày bao vây, liên quân Lạc Khương phải rút lui khi mùa xuân đến, nước sông dâng cao và bệnh dịch bùng phát trong quân địch. Chiến thắng này không chỉ bảo vệ được biên cương mà còn củng cố lòng tin giữa các dân tộc trong thành.",
        ],
      },

      {
        tab: "borderGuard",
        columns: 1,
        title:
          "Tây Quang Thành – nơi ánh sáng không bao giờ tắt, nơi đoàn kết không bao giờ phai mờ.",
        content: [
          "Tây Quang Thành đã trở thành mô hình thành công của chính sách dân tộc triều đình. Mặc dù không phải đô thành lớn, nhưng tầm quan trọng chiến lược và biểu tượng của nó ngày càng rõ rệt.",
          "Thành không chỉ là pháo đài bảo vệ biên cương, mà còn là cầu nối văn hóa, nơi các dân tộc cùng chung sống hòa thuận. Mô hình “Viện Đồng Tộc” được triều đình nghiên cứu để áp dụng cho các vùng biên khác.",
        ],
      },
    ],
  },
  {
    id: CastleName.ThanLongThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh.svg`,
    name: "Thần Long",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/than-long-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/than-long-bg-sm.png`,
    titleContent: "Thần Long Thành: Biểu tượng sức mạnh và sự bảo hộ",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: "terrain",
        title: "Vị trí địa lý và địa thế",
        columns: 2,
        variant: "primary",
        content: [
          "Trên đỉnh Thiên Đỉnh Sơn, nơi mây trắng quanh năm ôm lấy các sườn đá dựng đứng, Thần Long Thành trấn giữ vùng Bắc Cương như một con mắt rồng trên dải long mạch quốc gia. Từ thời xa xưa, nơi đây đã được xem là “đầu rồng uống sương” - đỉnh thiêng hội tụ khí trời và địa thế hiểm yếu, vừa linh thiêng vừa bất khả xâm phạm.",
        ],
      },

      {
        tab: "terrain",
        title: "Khởi nguồn",
        columns: 1,
        content: [
          "Thuở lập quốc, vùng Thiên Đỉnh Sơn bị yêu ma hoành hành, ép dân cống nạp và hiến tế đồng tử, ai chống lại đều bị tàn phá mùa màng, sát hại. Trước cảnh lầm than, một vị sư lập đàn cầu Long Thần cứu giúp.",
          "Trời đất bỗng tối sầm, thiên lôi giáng xuống Thiên Đỉnh Sơn tiêu diệt yêu ma. Khi tiếng gào rú tan biến, mưa lành rơi xuống, mang lại bình yên. Thần Long hiện thân, bay lượn rồi hòa vào núi non, trở thành Thủ Hộ của vùng đất.",
          "Từ đó, long khí hội tụ, tạo nên dãy Thiên Đỉnh Sơn vững chãi với long huyệt tại đỉnh – nơi tụ khí thiên địa và là thành trì tự nhiên bất khả xâm phạm.",
        ],
      },
      {
        tab: "terrain",
        title: "Ngọc Thiên Thanh",
        columns: 1,
        content: [
          "Rồng hóa thân vào đất đá, tạo nên dãy Thiên Đỉnh Sơn với thế “mây không tan, đá không mòn”. Long khí từ thân rồng thấm vào từng tấc đất, từng viên đá, khiến nơi đây trở thành “long huyệt” - nơi tụ khí thiên địa, tự nhiên tạo thành một pháo đài bất khả xâm phạm.",
          "Trước khi quy ẩn, Long Thần ngưng tụ tinh hoa long khí thành một viên ngọc xanh lam trong vắt như bầu trời sớm mai, gọi là Ngọc Thiên Thanh. Viên ngọc này được xem là “long nhãn” - mắt rồng soi sáng thời vận, có khả năng báo hiệu những biến cố lớn sẽ đến với đất nước.",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: "society",
        title: "Địa lý ",
        columns: 1,
        content: [
          "Thần Long Thành là trung tâm tinh thần, văn hóa và tri thức của vùng Bắc Cương suốt hàng trăm năm. Đời sống người dân gắn liền với nhịp sinh hoạt của thành: tiếng chuông Long Tâm Điện mở đầu ngày mới, ánh sáng Ngọc Thiên Thanh khi hoàng hôn như sự che chở của tổ tiên. Các nghi lễ trưởng thành, hôn nhân đều diễn ra tại đây.",
          "Thành còn là trung tâm tri thức với Thiên Văn Lầu và Tàng Kinh Các, nơi quy tụ hiền triết, lưu giữ sách vở, bản đồ, lịch sử và truyền thuyết, giúp định hướng sản xuất, giải quyết tranh chấp và giáo dục đạo đức cho các thế hệ.",
        ],
      },

      {
        tab: "society",
        title: "Kiến Trúc",
        columns: 1,
        content: [
          "Thiết kế theo thế địa lý Thành được xây dựng theo thế “Long Cư Vân Đỉnh” (rồng nằm trên đỉnh mây), sử dụng đá xanh khai thác từ chính núi Thiên Đỉnh, ghép theo lối  “thượng thiên hạ địa” - phía trên dựng các lầu cao vút tầng mây, phía dưới là nền móng vững chắc bám vào chân núi. ",
          "Cấu trúc kiến trúc chính bao gồm Cửu Trùng Đài, Long Tâm Điện, Thiên Văn Lầu , Tàng Kinh Các , Luyện Võ Đường ...",
        ],
      },

      {
        tab: "society",
        title: "Lễ Đón Long Vân",
        columns: 1,
        content: [
          "Cuối đông đầu xuân, khi mây trắng quần tụ trên đỉnh Thiên Đỉnh Sơn, người dân Bắc Cương biết Lễ Đón Long Vân sắp đến. Mười hai làng quanh núi chuẩn bị lễ vật, may áo mới, hát ca truyền thuyết Thần Long. Ngày chính lễ, tiếng trống chiêng vang khắp thung lũng, mọi tầng lớp cùng tụ hội không phân biệt sang hèn. Đêm xuống, hàng trăm đèn rồng được thả lên trời, như gửi linh hồn con cháu về với Thần Long tổ tiên.",
          "Trước mùa gieo mạ, người dân còn tổ chức Lễ Cầu Mùa. Ba ngày trước lễ, cả vùng ăn chay, giữ thân tâm thanh tịnh, chuẩn bị lễ vật tượng trưng cho mây, mưa và núi rừng. Ngày lễ, đoàn người hành hương lên Thiên Đỉnh Sơn, khiêng kiệu rồng tới Cửu Trụ Đài, thành kính cầu xin mưa thuận gió hòa. Dân gian tin rằng những cơn mưa sau lễ là phước lành Thần Long ban xuống.",
        ],
      },

      {
        tab: "society",
        title: "Lễ Tạ Ơn Mùa Màng",
        columns: 1,
        content: [
          "Khi mùa thu đến, lúa chín vàng khắp đồng ruộng, người dân Bắc Cương tổ chức Lễ Tạ Ơn Mùa Màng để cảm tạ Thần Long đã ban cho một năm mưa thuận gió hòa. Lễ mang không khí vui tươi, rộn ràng; mỗi nhà dâng lên những sản vật ngon nhất, trẻ em nô đùa trên đồng, người lớn làm cỗ mừng mùa bội thu.",
          "Ngoài các lễ lớn, Thần Long Thành còn hiện diện trong đời sống thường nhật qua nhiều tín ngưỡng giản dị: xin nước suối Thiên Đỉnh chữa bệnh, cầu con cái cho vợ chồng hiếm muộn, sĩ tử cầu may trước kỳ thi, và người đi xa cầu bình an. Những niềm tin ấy kết nối Thần Long với từng nhịp sống của người dân.",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: "borderGuard",
        title: "ĐẠI NẠN - TRẬN THỦ THIÊN ĐỈNH",
        columns: 2,
        content: [
          "Ngày đen tối nhất của vùng đất Vào cuối mùa thu năm Kỷ Hợi, khi lá vàng vừa rơi đầy sân thành, tin tức kinh hoàng ập đến: đoàn quân ngoại bang hùng hậu đã đánh chiếm hai phủ ven biển, đang kéo quân về phía núi thiêng. Không những sở hữu những loại vũ khí hình thù kì dị, khi sử dụng có tiếng nổ vang như sấm rền, chúng còn mang theo những “thầy phù thủy”. da trắng, mắt xanh, nói rằng muốn “nghiên cứu bí ẩn phương Đông”. Tin đồn lan xa khắp vùng: giặc ngoại quốc đã biết về Ngọc Thiên Thanh, chúng tin rằng viên ngọc chứa đựng sức mạnh có thể chế tạo ra thứ “lửa không tắt” để làm vũ khí. Dân chúng vừa hoảng sợ, vừa căm phẫn. Ngọc Thiên Thanh đâu chỉ đơn giản chỉ là một viên ngọc, nó là giá trị văn hóa, là linh hồn của vùng đất, nơi mà cha ông họ đã xây dựng, vun đắp, hi sinh để tạo nên Thần Long Thành được như bây giờ. Quân dân đồng tâm, thề một lòng bảo vệ di sản của cha ông.",
        ],
      },
    ],
  },
  {
    id: CastleName.LeHoaThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh.svg`,
    name: "Lê Hoa",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/le-hoa-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/le-hoa-bg-sm.png`,
    titleContent: "Lê Hoa Thành: Huyền thoại vùng đất linh thiêng",
    // content_1:
    //   "Lê Hoa Thành nằm ở trung tâm một thung lũng trù phú, được bao quanh bởi những cánh đồng lúa và những ngọn núi đầy hoa lê trắng muốt.",
    // content_2:
    //   "Mặc dù mang vẻ ngoài yên bình, Lê Hoa Thành luôn là mục tiêu của các thế lực ngoại bang và những kẻ tham lam quyền lực trong vương quốc.",
    // content_3:
    //   'Một lời tiên tri cổ xưa đã nói rằng:"Kẻ nào nắm giữ Lê Hoa Thành sẽ có quyền kiểm soát toàn bộ vương quốc."',
    // content_4:
    //   "Theo truyền thuyết, Lê Hoa Thành được xây dựng trên một vùng đất thiêng do một nữ thần ban phước.",
    // content_5:
    //   "Vào mỗi mùa xuân, hoa lê nở rộ trắng cả bầu trời, tượng trưng cho lòng trung thành và sự trong sạch.",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: "terrain",
        title: "Vị trí địa lý và địa thế",
        content: [
          "Tây Quang Thành tọa lạc tại vùng biên giới phía tây Đại An quốc, nằm trong lòng thung lũng hiểm trở nơi rừng Tùng Bạch giao thoa với dãy núi Ngưu Vĩ và dòng sông Mê Xuyên uốn lượn. Thung lũng này được bao quanh bởi những vách đá dựng đứng, chỉ có ba lối vào chính: Ải Tùng Quan về phía đông, Đèo Ngưu Vĩ về phía nam, và Cửa Mê Xuyên về phía bắc. Địa thế “một phu đương quan, vạn phu mạc mở” khiến nơi đây trở thành cửa ngõ chiến lược ngăn cách Đại An với các bộ tộc du mục phương Tây.",
        ],
      },

      {
        tab: "terrain",
        title: "Thời kỳ Thái Tổ",
        content: [
          "Dưới triều Thái Tổ, sau khi ổn định các thế lực địa phương, triều đình nhận ra tầm quan trọng của vùng đất này. Năm Thái Tổ thứ 12, hoàng triều ra chiếu dựng thành, lấy tên “Tây Quang” - “ánh sáng chiếu rọi phương Tây”, ý nói về sứ mệnh không chỉ bảo vệ biên cương mà còn khai hóa, giáo hóa với muôn dân phương ngoại.",
          "Việc xây dựng kéo dài ba năm, huy động dân phu từ các phủ huyện lân cận. Tường thành bằng đá sa thạch địa phương, cao ba trượng, dày một trượng hai, gồm hai lớp tường với hệ thống thoát nước tinh xảo.",
        ],
      },
      {
        tab: "terrain",
        title: "Giai đoạn phát triển",
        content: [
          "Ban đầu chỉ là đồn trú quân sự với khoảng 800 binh lính, Tây Quang dần thu hút dân cư định cư. Chính sách “tùy tục nhi trị” (theo phong tục mà trị) của triều đình khiến các dân tộc bản địa - người Túc ở thượng lưu sông Mê Xuyên, người Lạp trên các sườn núi Ngưu Vĩ, và người Chiêu Lan trong rừng Tùng Bạch - dần chấp nhận sự hiện diện của chính quyền trung ương.",
          "Người Kinh di cư đến chủ yếu là thương gia, thủ công nghiệp và quan lại, hình thành khu phố Kinh Bang ở trung tâm. Các dân tộc bản địa sinh sống tại các phường riêng: phường Túc Đường (chuyên về thủy sản, thương mại và vận tải sông nước), phường Lạp Sơn (khoáng sản, các loại quặng, nhân sâm), phường Chiêu Phố (khai thác gỗ và thảo dược).",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: "society",
        title: "Hệ thống Viện Đồng Tộc",
        content: [
          "Sau trận chiến lịch sử chống liên quân Lạc Khương vào năm Thánh Tông thứ 18, triều đình thành lập “Viện Đồng Tộc” - một cơ quan đặc biệt chỉ có tại Tây Quang. Viện do một Đồng tri là 1 viên quan từ Ngũ Phẩm trở lên, kết hợp với bốn Phó tri đại diện cho bốn dân tộc: Kinh, Túc, Lạp, Chiêu Lan.",
          "Các quyết định lớn phải được thông qua “Hội nghị Tứ tộc”, tổ chức vào mỗi ngày sóc vọng (mùng 1 và 15 âm lịch). Điều này tạo nên một mô hình quản lý độc đáo, vừa duy trì quyền uy trung ương vừa tôn trọng tự chủ của các cộng đồng.",
        ],
      },

      {
        tab: "society",
        title: "Kinh tế và thương mại",
        content: [
          "Tây Quang trở thành trung tâm trao đổi giữa vùng nông nghiệp phía đông và các vùng du mục phía tây. Chợ Tứ Tộc họp vào các ngày 3, 8, 13, 18, 23, 28 âm lịch, buôn bán từ lúa gạo, vải lụa đến ngựa, cừu, thảo dược quý hiếm.",
          "Đặc sản nổi tiếng của Tây Quang là “tằm Túc” (loại tằm đặc biệt của người Túc nuôi bằng những lá dâu mọc ven sông Mê Xuyên), “Sâm Kim Ngưu” (người Lạp khai thác ở bên sườn núi Ngưu Vĩ), và “tinh dầu Chiêu” ( được người Chiêu Lan chiết xuất từ các loài thực vật rừng Tùng Bạch).",
        ],
      },

      {
        tab: "society",
        title: "Lễ hội Quang Minh",
        content: [
          "Lễ hội Quang Minh bắt nguồn từ truyền thống thờ cúng tổ tiên của người Túc, kết hợp với tín ngưỡng thờ Thành hoàng thành của người Kinh. Theo truyền thuyết, trong đêm rằm tháng Chín năm đầu tiên thành được dựng, một ánh sáng kỳ lạ xuất hiện trên sông Mê Xuyên, báo hiệu sự bình an cho vùng đất.",
          "Chuẩn bị lễ hội bắt đầu từ đầu tháng Chín. Mỗi gia đình trong thành đều phải làm ít nhất một chiếc đèn lồng, với hoa văn đặc trưng của dân tộc mình:",
          "Người Kinh: rồng phượng, có viết lời cầu phúc bằng chữ Nôm",
          "Người Túc: hoa văn sóng nước, cá tôm",
          "Người Lạp: biểu tượng núi đá nhấp nhô",
          "Người Chiêu Lan: lá cây, hình thú rừng",
          "Đêm rằm, toàn thành dân tập trung tại bến Quang Minh. Các gia đình lần lượt thả đèn theo thứ tự: trước tiên là gia đình có con em gia nhập quân ngũ (cầu bình an), tiếp đến là các cặp đôi mới cưới (cầu hạnh phúc), rồi đến các gia đình có người cao tuổi (cầu trường thọ), cuối cùng là trẻ em (cầu học hành tiến bộ).",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: "borderGuard",
        title: "Bối cảnh xung đột",
        content: [
          "Năm Thánh Tông thứ 18, liên minh các bộ tộc Lạc Khương từ phía tây tràn qua biên giới, nhằm chiếm đoạt con đường giao thương và nguồn nước từ sông Mê Xuyên. Cuộc tấn công diễn ra vào mùa đông, khi sông Mê Xuyên cạn, thuận lợi cho kỵ binh thảo nguyên.",
        ],
      },

      {
        tab: "borderGuard",
        title: "Chiến thuật phòng thủ",
        content: [
          "Tri Huyện Tây Quang lúc bấy giờ là Nguyễn Trọng Đính, hiểu rõ tính cách từng dân tộc. Ông áp dụng chiến thuật “tứ tộc liên hoàn”:",
          "Người Kinh giữ tường thành chính, sử dụng hỏa khí",
          "Người Túc phụ trách thủy chiến",
          "Người Lạp vận chuyển quân lương",
          "Người Chiêu Lan làm nhiệm vụ trinh sát, mai phục trong rừng",
        ],
      },

      {
        tab: "borderGuard",
        title: "Kết quả",
        content: [
          "Sau 40 ngày bao vây, liên quân Lạc Khương phải rút lui khi mùa xuân đến, nước sông dâng cao và bệnh dịch bùng phát trong quân địch. Chiến thắng này không chỉ bảo vệ được biên cương mà còn củng cố lòng tin giữa các dân tộc trong thành.",
        ],
      },

      {
        tab: "borderGuard",
        title:
          "Tây Quang Thành – nơi ánh sáng không bao giờ tắt, nơi đoàn kết không bao giờ phai mờ.",
        content: [
          "Tây Quang Thành đã trở thành mô hình thành công của chính sách dân tộc triều đình. Mặc dù không phải đô thành lớn, nhưng tầm quan trọng chiến lược và biểu tượng của nó ngày càng rõ rệt.",
          "Thành không chỉ là pháo đài bảo vệ biên cương, mà còn là cầu nối văn hóa, nơi các dân tộc cùng chung sống hòa thuận. Mô hình “Viện Đồng Tộc” được triều đình nghiên cứu để áp dụng cho các vùng biên khác.",
        ],
      },
    ],
  },
  {
    id: CastleName.HoaPhuongThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh.svg`,
    name: "Hỏa Phượng",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/hoa-phuong-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/hoa-phuong-bg-sm.png`,
    titleContent: "Hỏa Phượng Thành: Biểu tượng của lửa và sự tái sinh",
    // content_1:
    //   "Hỏa Phượng Thành nằm ở trung tâm một vùng đồng bằng lửa, được bao quanh bởi các mạch núi lửa ngầm hoạt động âm ỉ. Nơi đây nổi tiếng với khí hậu khô cằn, mặt đất đỏ rực và những dải dung nham chảy qua các khe núi, tạo thành cảnh sắc huyền ảo nhưng cũng đầy nguy hiểm.",
    // content_2:
    //   'Thành phố được xây dựng với những tòa tháp lửa cao chót vót, mang phong cách kiến trúc rực rỡ, sử dụng đá bazan và pha lê lửa đặc trưng. Tên gọi "Hỏa Phượng Thành" bắt nguồn từ truyền thuyết về Phượng Hoàng Lửa - sinh vật thần thoại biểu tượng cho sự tái sinh và bất khuất.',
    // content_3:
    //   "Theo truyền thuyết, Phượng Hoàng đã từng hy sinh để bảo vệ vùng đất khỏi một thảm họa thiên nhiên. Từ đó, linh hồn của nó hòa quyện vào ngọn lửa bất diệt, trở thành sức mạnh bảo vệ thành phố.",
    // content_4:
    //   "Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham - những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa.",
    // content_5:
    //   "Hỏa Phượng Thành là trung tâm khai thác khoáng sản quý hiếm, đặc biệt là hồng ngọc lửa và pha lê dung nham - những vật liệu chỉ tìm thấy trong lòng đất nóng bỏng của vùng này. Nền kinh tế của thành phố dựa vào việc trao đổi các tài nguyên độc đáo và sản xuất vũ khí từ thép lửa.",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: "terrain",
        title: "Vị trí địa lý và địa thế",
        content: [
          "Tây Quang Thành tọa lạc tại vùng biên giới phía tây Đại An quốc, nằm trong lòng thung lũng hiểm trở nơi rừng Tùng Bạch giao thoa với dãy núi Ngưu Vĩ và dòng sông Mê Xuyên uốn lượn. Thung lũng này được bao quanh bởi những vách đá dựng đứng, chỉ có ba lối vào chính: Ải Tùng Quan về phía đông, Đèo Ngưu Vĩ về phía nam, và Cửa Mê Xuyên về phía bắc. Địa thế “một phu đương quan, vạn phu mạc mở” khiến nơi đây trở thành cửa ngõ chiến lược ngăn cách Đại An với các bộ tộc du mục phương Tây.",
        ],
      },

      {
        tab: "terrain",
        title: "Thời kỳ Thái Tổ",
        content: [
          "Dưới triều Thái Tổ, sau khi ổn định các thế lực địa phương, triều đình nhận ra tầm quan trọng của vùng đất này. Năm Thái Tổ thứ 12, hoàng triều ra chiếu dựng thành, lấy tên “Tây Quang” - “ánh sáng chiếu rọi phương Tây”, ý nói về sứ mệnh không chỉ bảo vệ biên cương mà còn khai hóa, giáo hóa với muôn dân phương ngoại.",
          "Việc xây dựng kéo dài ba năm, huy động dân phu từ các phủ huyện lân cận. Tường thành bằng đá sa thạch địa phương, cao ba trượng, dày một trượng hai, gồm hai lớp tường với hệ thống thoát nước tinh xảo.",
        ],
      },
      {
        tab: "terrain",
        title: "Giai đoạn phát triển",
        content: [
          "Ban đầu chỉ là đồn trú quân sự với khoảng 800 binh lính, Tây Quang dần thu hút dân cư định cư. Chính sách “tùy tục nhi trị” (theo phong tục mà trị) của triều đình khiến các dân tộc bản địa - người Túc ở thượng lưu sông Mê Xuyên, người Lạp trên các sườn núi Ngưu Vĩ, và người Chiêu Lan trong rừng Tùng Bạch - dần chấp nhận sự hiện diện của chính quyền trung ương.",
          "Người Kinh di cư đến chủ yếu là thương gia, thủ công nghiệp và quan lại, hình thành khu phố Kinh Bang ở trung tâm. Các dân tộc bản địa sinh sống tại các phường riêng: phường Túc Đường (chuyên về thủy sản, thương mại và vận tải sông nước), phường Lạp Sơn (khoáng sản, các loại quặng, nhân sâm), phường Chiêu Phố (khai thác gỗ và thảo dược).",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: "society",
        title: "Hệ thống Viện Đồng Tộc",
        content: [
          "Sau trận chiến lịch sử chống liên quân Lạc Khương vào năm Thánh Tông thứ 18, triều đình thành lập “Viện Đồng Tộc” - một cơ quan đặc biệt chỉ có tại Tây Quang. Viện do một Đồng tri là 1 viên quan từ Ngũ Phẩm trở lên, kết hợp với bốn Phó tri đại diện cho bốn dân tộc: Kinh, Túc, Lạp, Chiêu Lan.",
          "Các quyết định lớn phải được thông qua “Hội nghị Tứ tộc”, tổ chức vào mỗi ngày sóc vọng (mùng 1 và 15 âm lịch). Điều này tạo nên một mô hình quản lý độc đáo, vừa duy trì quyền uy trung ương vừa tôn trọng tự chủ của các cộng đồng.",
        ],
      },

      {
        tab: "society",
        title: "Kinh tế và thương mại",
        content: [
          "Tây Quang trở thành trung tâm trao đổi giữa vùng nông nghiệp phía đông và các vùng du mục phía tây. Chợ Tứ Tộc họp vào các ngày 3, 8, 13, 18, 23, 28 âm lịch, buôn bán từ lúa gạo, vải lụa đến ngựa, cừu, thảo dược quý hiếm.",
          "Đặc sản nổi tiếng của Tây Quang là “tằm Túc” (loại tằm đặc biệt của người Túc nuôi bằng những lá dâu mọc ven sông Mê Xuyên), “Sâm Kim Ngưu” (người Lạp khai thác ở bên sườn núi Ngưu Vĩ), và “tinh dầu Chiêu” ( được người Chiêu Lan chiết xuất từ các loài thực vật rừng Tùng Bạch).",
        ],
      },

      {
        tab: "society",
        title: "Lễ hội Quang Minh",
        content: [
          "Lễ hội Quang Minh bắt nguồn từ truyền thống thờ cúng tổ tiên của người Túc, kết hợp với tín ngưỡng thờ Thành hoàng thành của người Kinh. Theo truyền thuyết, trong đêm rằm tháng Chín năm đầu tiên thành được dựng, một ánh sáng kỳ lạ xuất hiện trên sông Mê Xuyên, báo hiệu sự bình an cho vùng đất.",
          "Chuẩn bị lễ hội bắt đầu từ đầu tháng Chín. Mỗi gia đình trong thành đều phải làm ít nhất một chiếc đèn lồng, với hoa văn đặc trưng của dân tộc mình:",
          "Người Kinh: rồng phượng, có viết lời cầu phúc bằng chữ Nôm",
          "Người Túc: hoa văn sóng nước, cá tôm",
          "Người Lạp: biểu tượng núi đá nhấp nhô",
          "Người Chiêu Lan: lá cây, hình thú rừng",
          "Đêm rằm, toàn thành dân tập trung tại bến Quang Minh. Các gia đình lần lượt thả đèn theo thứ tự: trước tiên là gia đình có con em gia nhập quân ngũ (cầu bình an), tiếp đến là các cặp đôi mới cưới (cầu hạnh phúc), rồi đến các gia đình có người cao tuổi (cầu trường thọ), cuối cùng là trẻ em (cầu học hành tiến bộ).",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: "borderGuard",
        title: "Bối cảnh xung đột",
        content: [
          "Năm Thánh Tông thứ 18, liên minh các bộ tộc Lạc Khương từ phía tây tràn qua biên giới, nhằm chiếm đoạt con đường giao thương và nguồn nước từ sông Mê Xuyên. Cuộc tấn công diễn ra vào mùa đông, khi sông Mê Xuyên cạn, thuận lợi cho kỵ binh thảo nguyên.",
        ],
      },

      {
        tab: "borderGuard",
        title: "Chiến thuật phòng thủ",
        content: [
          "Tri Huyện Tây Quang lúc bấy giờ là Nguyễn Trọng Đính, hiểu rõ tính cách từng dân tộc. Ông áp dụng chiến thuật “tứ tộc liên hoàn”:",
          "Người Kinh giữ tường thành chính, sử dụng hỏa khí",
          "Người Túc phụ trách thủy chiến",
          "Người Lạp vận chuyển quân lương",
          "Người Chiêu Lan làm nhiệm vụ trinh sát, mai phục trong rừng",
        ],
      },

      {
        tab: "borderGuard",
        title: "Kết quả",
        content: [
          "Sau 40 ngày bao vây, liên quân Lạc Khương phải rút lui khi mùa xuân đến, nước sông dâng cao và bệnh dịch bùng phát trong quân địch. Chiến thắng này không chỉ bảo vệ được biên cương mà còn củng cố lòng tin giữa các dân tộc trong thành.",
        ],
      },

      {
        tab: "borderGuard",
        title:
          "Tây Quang Thành – nơi ánh sáng không bao giờ tắt, nơi đoàn kết không bao giờ phai mờ.",
        content: [
          "Tây Quang Thành đã trở thành mô hình thành công của chính sách dân tộc triều đình. Mặc dù không phải đô thành lớn, nhưng tầm quan trọng chiến lược và biểu tượng của nó ngày càng rõ rệt.",
          "Thành không chỉ là pháo đài bảo vệ biên cương, mà còn là cầu nối văn hóa, nơi các dân tộc cùng chung sống hòa thuận. Mô hình “Viện Đồng Tộc” được triều đình nghiên cứu để áp dụng cho các vùng biên khác.",
        ],
      },
    ],
  },
];
