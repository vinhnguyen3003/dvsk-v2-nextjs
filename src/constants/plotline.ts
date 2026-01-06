/* eslint-disable max-lines */
import { CastleName } from "@/types/character";
import { GET_STATIC_IMAGE_URL } from "./commons";
import {
  PlotlineDetailTabType,
  PlotSection,
  PlotVariantEnum,
} from "@/types/plotline";

export interface PlotLineItem {
  id: CastleName;
  logo: string;
  name: string;
  background: string;
  backgroundDetail: string;
  titleContent: string;
  sections: PlotSection[];
  castleImages: string[];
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
        tab: PlotlineDetailTabType.Terrain,
        title: "Vị trí địa lý và địa thế",
        variant: PlotVariantEnum.Primary,
        columns: 2,
        content: [
          "Tây Quang Thành tọa lạc tại vùng biên giới phía tây Đại An quốc, nằm trong lòng thung lũng hiểm trở nơi rừng Tùng Bạch giao thoa với dãy núi Ngưu Vĩ và dòng sông Mê Xuyên uốn lượn. Thung lũng này được bao quanh bởi những vách đá dựng đứng, chỉ có ba lối vào chính: Ải Tùng Quan về phía đông, Đèo Ngưu Vĩ về phía nam, và Cửa Mê Xuyên về phía bắc. Địa thế “một phu đương quan, vạn phu mạc mở” khiến nơi đây trở thành cửa ngõ chiến lược ngăn cách Đại An với các bộ tộc du mục phương Tây.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Thời kỳ Thái Tổ",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Dưới triều Thái Tổ, sau khi ổn định các thế lực địa phương, triều đình nhận ra tầm quan trọng của vùng đất này. Năm Thái Tổ thứ 12, hoàng triều ra chiếu dựng thành, lấy tên “Tây Quang” - “ánh sáng chiếu rọi phương Tây”, ý nói về sứ mệnh không chỉ bảo vệ biên cương mà còn khai hóa, giáo hóa với muôn dân phương ngoại.",
          "Việc xây dựng kéo dài ba năm, huy động dân phu từ các phủ huyện lân cận. Tường thành bằng đá sa thạch địa phương, cao ba trượng, dày một trượng hai, gồm hai lớp tường với hệ thống thoát nước tinh xảo.",
        ],
      },
      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Giai đoạn phát triển",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Ban đầu chỉ là đồn trú quân sự với khoảng 800 binh lính, Tây Quang dần thu hút dân cư định cư. Chính sách “tùy tục nhi trị” (theo phong tục mà trị) của triều đình khiến các dân tộc bản địa - người Túc ở thượng lưu sông Mê Xuyên, người Lạp trên các sườn núi Ngưu Vĩ, và người Chiêu Lan trong rừng Tùng Bạch - dần chấp nhận sự hiện diện của chính quyền trung ương.",
          "Người Kinh di cư đến chủ yếu là thương gia, thủ công nghiệp và quan lại, hình thành khu phố Kinh Bang ở trung tâm. Các dân tộc bản địa sinh sống tại các phường riêng: phường Túc Đường (chuyên về thủy sản, thương mại và vận tải sông nước), phường Lạp Sơn (khoáng sản, các loại quặng, nhân sâm), phường Chiêu Phố (khai thác gỗ và thảo dược).",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: PlotlineDetailTabType.Society,
        title: "Hệ thống Viện Đồng Tộc",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Sau trận chiến lịch sử chống liên quân Lạc Khương vào năm Thánh Tông thứ 18, triều đình thành lập “Viện Đồng Tộc” - một cơ quan đặc biệt chỉ có tại Tây Quang. Viện do một Đồng tri là 1 viên quan từ Ngũ Phẩm trở lên, kết hợp với bốn Phó tri đại diện cho bốn dân tộc: Kinh, Túc, Lạp, Chiêu Lan.",
          "Các quyết định lớn phải được thông qua “Hội nghị Tứ tộc”, tổ chức vào mỗi ngày sóc vọng (mùng 1 và 15 âm lịch). Điều này tạo nên một mô hình quản lý độc đáo, vừa duy trì quyền uy trung ương vừa tôn trọng tự chủ của các cộng đồng.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Kinh tế và thương mại",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Tây Quang trở thành trung tâm trao đổi giữa vùng nông nghiệp phía đông và các vùng du mục phía tây. Chợ Tứ Tộc họp vào các ngày 3, 8, 13, 18, 23, 28 âm lịch, buôn bán từ lúa gạo, vải lụa đến ngựa, cừu, thảo dược quý hiếm.",
          "Đặc sản nổi tiếng của Tây Quang là “tằm Túc” (loại tằm đặc biệt của người Túc nuôi bằng những lá dâu mọc ven sông Mê Xuyên), “Sâm Kim Ngưu” (người Lạp khai thác ở bên sườn núi Ngưu Vĩ), và “tinh dầu Chiêu” ( được người Chiêu Lan chiết xuất từ các loài thực vật rừng Tùng Bạch).",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Lễ hội Quang Minh",
        columns: 2,
        variant: PlotVariantEnum.Secondary,
        content: [
          "Lễ hội Quang Minh bắt nguồn từ truyền thống thờ cúng tổ tiên của người Túc, kết hợp với tín ngưỡng thờ Thành hoàng thành của người Kinh. Theo truyền thuyết, trong đêm rằm tháng Chín năm đầu tiên thành được dựng, một ánh sáng kỳ lạ xuất hiện trên sông Mê Xuyên, báo hiệu sự bình an cho vùng đất.",
          "Từ đầu tháng Chín, mỗi gia đình làm ít nhất một đèn lồng mang hoa văn dân tộc: người Kinh vẽ rồng phượng, người Túc họa sóng nước, người Lạp khắc núi đá, người Chiêu Lan trang trí lá cây và thú rừng.",
          "Đêm rằm, dân chúng tụ hội bên bến Quang Minh thả đèn theo thứ tự: gia đình có người nhập ngũ, cặp đôi mới cưới, gia đình có người cao tuổi và cuối cùng là trẻ em, gửi gắm ước nguyện bình an, hạnh phúc và học hành tiến bộ.",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Bối cảnh xung đột",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Năm Thánh Tông thứ 18, liên minh các bộ tộc Lạc Khương từ phía tây tràn qua biên giới, nhằm chiếm đoạt con đường giao thương và nguồn nước từ sông Mê Xuyên. Cuộc tấn công diễn ra vào mùa đông, khi sông Mê Xuyên cạn, thuận lợi cho kỵ binh thảo nguyên.",
        ],
      },

      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Chiến thuật phòng thủ",
        variant: PlotVariantEnum.Secondary,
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
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Kết quả",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Sau 40 ngày bao vây, liên quân Lạc Khương phải rút lui khi mùa xuân đến, nước sông dâng cao và bệnh dịch bùng phát trong quân địch. Chiến thắng này không chỉ bảo vệ được biên cương mà còn củng cố lòng tin giữa các dân tộc trong thành.",
        ],
      },

      {
        tab: PlotlineDetailTabType.BorderGuard,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title:
          "Tây Quang Thành – nơi ánh sáng không bao giờ tắt, nơi đoàn kết không bao giờ phai mờ.",
        content: [
          "Tây Quang Thành đã trở thành mô hình thành công của chính sách dân tộc triều đình. Mặc dù không phải đô thành lớn, nhưng tầm quan trọng chiến lược và biểu tượng của nó ngày càng rõ rệt.",
          "Thành không chỉ là pháo đài bảo vệ biên cương, mà còn là cầu nối văn hóa, nơi các dân tộc cùng chung sống hòa thuận. Mô hình “Viện Đồng Tộc” được triều đình nghiên cứu để áp dụng cho các vùng biên khác.",
        ],
      },

      /* ================= TINH NHUỆ ================= */

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Kình Ngư Quân - Cấp 3",
        content: [
          "Thủy quân tinh nhuệ trấn giữ sông Mê Xuyên, phòng tuyến thủy lộ phía Bắc Tây Quang. Mặc giáp vảy cá khảm ngọc xanh, dùng khiên da cá sấu. Trước khi tuần tra, làm lễ Tế Thủy Thần cầu sông yên nước lặng.",
        ],
        image: "kinh-ngu-quan.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Thiết Sơn Quân - Cấp 4",
        content: [
          "Sơn binh canh giữ đèo núi dãy Ngưu Vĩ, bảo vệ cửa ải phía Nam. Trang bị giáp kim loại ghép da thú, mũ trụ đầu trâu rừng, khiên gỗ bọc sắt. Hoàng hôn mỗi ngày đều làm lễ Bái Sơn Thần cầu giữ vững biên cương.",
        ],
        image: "thiet-son-quan.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Thần Lâm Quân - Cấp 5",
        content: [
          "Đặc nhiệm rừng Tùng Bạch, chuyên trinh sát, cảnh báo sớm và tiêu hao địch từ xa. Mặc giáp ngụy trang bằng dây leo, vỏ cây; dùng khiên tre nhỏ. Trước khi hành quân, cử hành lễ Giao Ước Lâm Tộc xin rừng núi che chở.",
        ],
        image: "than-lam-quan.png",
      },
    ],
    castleImages: [
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-1.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-2.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-3.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-4.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-5.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/tay-quang-thanh-6.png`,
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
        tab: PlotlineDetailTabType.Terrain,
        title: "Vị trí địa lý và địa thế",
        columns: 2,
        variant: PlotVariantEnum.Primary,
        content: [
          "Trên đỉnh Thiên Đỉnh Sơn, nơi mây trắng quanh năm ôm lấy các sườn đá dựng đứng, Thần Long Thành trấn giữ vùng Bắc Cương như một con mắt rồng trên dải long mạch quốc gia. Từ thời xa xưa, nơi đây đã được xem là “đầu rồng uống sương” - đỉnh thiêng hội tụ khí trời và địa thế hiểm yếu, vừa linh thiêng vừa bất khả xâm phạm.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Khởi nguồn",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Thuở lập quốc, vùng Thiên Đỉnh Sơn bị yêu ma hoành hành, ép dân cống nạp và hiến tế đồng tử, ai chống lại đều bị tàn phá mùa màng, sát hại. Trước cảnh lầm than, một vị sư lập đàn cầu Long Thần cứu giúp.",
          "Trời đất bỗng tối sầm, thiên lôi giáng xuống Thiên Đỉnh Sơn tiêu diệt yêu ma. Khi tiếng gào rú tan biến, mưa lành rơi xuống, mang lại bình yên. Thần Long hiện thân, bay lượn rồi hòa vào núi non, trở thành Thủ Hộ của vùng đất.",
          "Từ đó, long khí hội tụ, tạo nên dãy Thiên Đỉnh Sơn vững chãi với long huyệt tại đỉnh – nơi tụ khí thiên địa và là thành trì tự nhiên bất khả xâm phạm.",
        ],
      },
      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Ngọc Thiên Thanh",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Rồng hóa thân vào đất đá, tạo nên dãy Thiên Đỉnh Sơn với thế “mây không tan, đá không mòn”. Long khí từ thân rồng thấm vào từng tấc đất, từng viên đá, khiến nơi đây trở thành “long huyệt” - nơi tụ khí thiên địa, tự nhiên tạo thành một pháo đài bất khả xâm phạm.",
          "Trước khi quy ẩn, Long Thần ngưng tụ tinh hoa long khí thành một viên ngọc xanh lam trong vắt như bầu trời sớm mai, gọi là Ngọc Thiên Thanh. Viên ngọc này được xem là “long nhãn” - mắt rồng soi sáng thời vận, có khả năng báo hiệu những biến cố lớn sẽ đến với đất nước.",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: PlotlineDetailTabType.Society,
        title: "Địa lý ",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Thần Long Thành là trung tâm tinh thần, văn hóa và tri thức của vùng Bắc Cương suốt hàng trăm năm. Đời sống người dân gắn liền với nhịp sinh hoạt của thành: tiếng chuông Long Tâm Điện mở đầu ngày mới, ánh sáng Ngọc Thiên Thanh khi hoàng hôn như sự che chở của tổ tiên. Các nghi lễ trưởng thành, hôn nhân đều diễn ra tại đây.",
          "Thành còn là trung tâm tri thức với Thiên Văn Lầu và Tàng Kinh Các, nơi quy tụ hiền triết, lưu giữ sách vở, bản đồ, lịch sử và truyền thuyết, giúp định hướng sản xuất, giải quyết tranh chấp và giáo dục đạo đức cho các thế hệ.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Kiến Trúc",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Thiết kế theo thế địa lý Thành được xây dựng theo thế “Long Cư Vân Đỉnh” (rồng nằm trên đỉnh mây), sử dụng đá xanh khai thác từ chính núi Thiên Đỉnh, ghép theo lối  “thượng thiên hạ địa” - phía trên dựng các lầu cao vút tầng mây, phía dưới là nền móng vững chắc bám vào chân núi. ",
          "Cấu trúc kiến trúc chính bao gồm Cửu Trùng Đài, Long Tâm Điện, Thiên Văn Lầu , Tàng Kinh Các , Luyện Võ Đường ...",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Lễ Đón Long Vân",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Cuối đông đầu xuân, khi mây trắng quần tụ trên đỉnh Thiên Đỉnh Sơn, người dân Bắc Cương biết Lễ Đón Long Vân sắp đến. Mười hai làng quanh núi chuẩn bị lễ vật, may áo mới, hát ca truyền thuyết Thần Long. Ngày chính lễ, tiếng trống chiêng vang khắp thung lũng, mọi tầng lớp cùng tụ hội không phân biệt sang hèn. Đêm xuống, hàng trăm đèn rồng được thả lên trời, như gửi linh hồn con cháu về với Thần Long tổ tiên.",
          "Trước mùa gieo mạ, người dân còn tổ chức Lễ Cầu Mùa. Ba ngày trước lễ, cả vùng ăn chay, giữ thân tâm thanh tịnh, chuẩn bị lễ vật tượng trưng cho mây, mưa và núi rừng. Ngày lễ, đoàn người hành hương lên Thiên Đỉnh Sơn, khiêng kiệu rồng tới Cửu Trụ Đài, thành kính cầu xin mưa thuận gió hòa. Dân gian tin rằng những cơn mưa sau lễ là phước lành Thần Long ban xuống.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Lễ Tạ Ơn Mùa Màng",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Khi mùa thu đến, lúa chín vàng khắp đồng ruộng, người dân Bắc Cương tổ chức Lễ Tạ Ơn Mùa Màng để cảm tạ Thần Long đã ban cho một năm mưa thuận gió hòa. Lễ mang không khí vui tươi, rộn ràng; mỗi nhà dâng lên những sản vật ngon nhất, trẻ em nô đùa trên đồng, người lớn làm cỗ mừng mùa bội thu.",
          "Ngoài các lễ lớn, Thần Long Thành còn hiện diện trong đời sống thường nhật qua nhiều tín ngưỡng giản dị: xin nước suối Thiên Đỉnh chữa bệnh, cầu con cái cho vợ chồng hiếm muộn, sĩ tử cầu may trước kỳ thi, và người đi xa cầu bình an. Những niềm tin ấy kết nối Thần Long với từng nhịp sống của người dân.",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "ĐẠI NẠN - TRẬN THỦ THIÊN ĐỈNH",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Ngày đen tối nhất của vùng đất Vào cuối mùa thu năm Kỷ Hợi, khi lá vàng vừa rơi đầy sân thành, tin tức kinh hoàng ập đến: đoàn quân ngoại bang hùng hậu đã đánh chiếm hai phủ ven biển, đang kéo quân về phía núi thiêng. Không những sở hữu những loại vũ khí hình thù kì dị, khi sử dụng có tiếng nổ vang như sấm rền, chúng còn mang theo những “thầy phù thủy”. da trắng, mắt xanh, nói rằng muốn “nghiên cứu bí ẩn phương Đông”. Tin đồn lan xa khắp vùng: giặc ngoại quốc đã biết về Ngọc Thiên Thanh, chúng tin rằng viên ngọc chứa đựng sức mạnh có thể chế tạo ra thứ “lửa không tắt” để làm vũ khí. Dân chúng vừa hoảng sợ, vừa căm phẫn. Ngọc Thiên Thanh đâu chỉ đơn giản chỉ là một viên ngọc, nó là giá trị văn hóa, là linh hồn của vùng đất, nơi mà cha ông họ đã xây dựng, vun đắp, hi sinh để tạo nên Thần Long Thành được như bây giờ. Quân dân đồng tâm, thề một lòng bảo vệ di sản của cha ông.",
        ],
      },

      /* ================= TINH NHUỆ ================= */

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Long Giáp Tử - Cấp 3",
        content: [
          "Bộ binh chủ lực đời đầu, trấn giữ chân tháp phía Bắc – nơi lưu dấu Long Thần. Mặc giáp thép đen vảy rồng, mũ hai sừng cong, khiên bát giác chạm rồng cuộn Long Châu. Mỗi đêm trăng, làm lễ Mãn Long Trì cầu Thần Long phù hộ cho thành.",
        ],
        image: "long-giap-tu.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Tinh Binh Thần Long - Cấp 4",
        content: [
          "Tuyển từ Long Giáp Tử xuất sắc, huấn luyện tại Lầu Ngọc. Trang bị giáp bạc chạm rồng–mây, giáo dài khảm bạc và khiên rồng trắng. Trước khi xuất trận, làm lễ Ngọc Long Tập, uống nước suối thiêng để tăng sức bền và tinh thần.",
        ],
        image: "tinh-binh-than-long.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Thần Long Vệ - Cấp 5",
        content: [
          "Đội cận vệ đặc nhiệm tinh nhuệ, trực tiếp hộ giá Hoàng đế tại Đỉnh Thiên Long và viên Ngọc Rồng. Mặc giáp vàng khắc rồng–phụng, dùng hoàng kim thương và khiên nạm Long Châu. Khi Ngọc Rồng phát sáng, giáp họ tỏa quang như Long Thần hiện thân, tiếp thêm sĩ khí cho toàn quân.",
        ],
        image: "than-long-ve.png",
      },
    ],
    castleImages: [
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-1.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-2.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-3.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-4.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-5.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/than-long-thanh-6.png`,
    ],
  },
  {
    id: CastleName.LeHoaThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh.svg`,
    name: "Lê Hoa",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/le-hoa-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/le-hoa-bg-sm.png`,
    titleContent: "Lê Hoa Thành: Huyền thoại vùng đất linh thiêng",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Vị trí địa lý và địa thế",
        variant: PlotVariantEnum.Primary,
        columns: 2,
        content: [
          "Tọa lạc giữa thung lũng Lạc Điền, Lê Hoa Thành sở hữu địa thế “tứ linh hội tụ”: phía Bắc tựa dãy Bạch Mộc Sơn cao 999 thước, đỉnh núi quanh năm phủ sương trắng; phía Nam mở ra cánh đồng Lạc Điền bao la với sông Thanh Lưu uốn lượn như dải lụa xanh; phía Đông dựa vào đồi Phụng Hoàng với hai ngọn núi đôi tựa cánh phượng; phía Tây nghiêng về thác Bạch Liên bảy tầng trắng xóa bốn mùa. Theo kinh thư địa lý cổ, đây là thế phong thủy Phượng hoàng bão noãn, long mạch tụ khí, sinh khí dồi dào, mỗi sớm sương mù bốc lên từ thung lũng khiến nơi đây tựa chốn Bồng Lai tiên cảnh giữa trần gian.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Truyền thuyết Nữ thần Lê Hoa",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Tương truyền vào thời vua Thái Tổ, vùng Lạc Điền từng trải qua 3 năm đại hạn. Ruộng đồng khô cằn, dân chúng lầm than. Một đêm rằm tháng Hai, trời đỗ mưa bão, chợt có ánh sáng kỳ lạ chiếu từ đỉnh Bạch Mộc Sơn xuống.",
          "Sáng hôm sau, dân làng thấy một nàng tiên tựa như băng tuyết, mặc áo trắng, tóc buông dài, đang ngồi dưới gốc cây đa cổ thụ bên suối. Nàng vừa khóc vừa hát:",
          "Muôn dân khổ đau, lòng não nề,",
          "Xin chịu kiếp phàm, gieo hạt lê.",
          "Hoa nở trắng trời, lòng dân ấm, ",
          "Quả chín vàng ươm, độ tứ bề.",
          "Rồi, nàng hóa thành cánh hoa bay, rải khắp thung lũng. Một thời gian sau, nơi nào có cánh hoa rơi, nơi ấy mọc lên những cây lê thần. Quả ngọt như mật, lá có thể chữa bách bệnh, gỗ chống được sấm sét. Từ đó, vùng này được gọi là “Cõi Lê Hoa”, và nữ thần được dân chúng tôn thờ với tên “Lê Hoa Thánh Mẫu”.",
        ],
      },

      /* ================= XÃ HỘI ================= */

      {
        tab: PlotlineDetailTabType.Society,
        title: "Tịnh Tâm Điện - Trung tâm tâm linh",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Điện thờ Lê Hoa Thánh Mẫu được xây theo kiểu “Đinh thự tam gian”:",
          "Tiền đường: Nơi dân chúng cúng bái, cầu nguyện",
          "Trung đường: Đặt tượng Thánh Mẫu cao 7 thước, bằng ngọc Hòa Điền",
          "Hậu cung: Kho tàng, sách vở, và cư ngụ của các vị thầy tế",
          "Tượng Thánh Mẫu được tạc tinh xảo: gương mặt từ bi, mắt nhìn xa xăm,1 tay đang cầm đóa hoa lê, để tưởng nhớ công lao của Người khi hóa thân mình thành vạn cây lê, cứu đói cho muôn dân",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Lễ Khai Hoa (3/2 âm lịch):",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Nghi lễ bắt đầu từ 5h sáng với việc “Rửa tượng, thắp hương, dâng hoa quả”. Rước kiệu Thánh Mẫu đi một vòng quanh Hồ Thủy Hoa. Tất cả mọi người mặc áo trắng, tay cầm nhành lê hoa. Kết thúc bằng việc thả đèn hoa đăng trên hồ, cầu cho quốc thái dân an",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Lễ Tạ Thu (15/8 âm lịch):",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Tạ ơn Thánh Mẫu đã phù trợ mùa màng bội thu. Dâng những quả lê đầu mùa, to nhất và ngọt nhất. Tổ chức hội chợ, biểu diễn ca trù, hát xẩm, múa rối nước",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Kinh tế – thủ công",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Lê Hoa Thành được xây dựng theo nguyên lý “Nội thành - Ngoại quách” với 3 vòng phòng thủ:",
          "Ngoại quách: Tường đá núi Bạch Mộc Sơn cao 3 trượng, dày 2 trượng, có 8 cửa theo bát quái, mỗi cửa dựng tháp canh 5 tầng với chuông đồng lớn.",
          "Trung thành: Khu dân cư, chợ búa và thủ công nghiệp; đường phố quy hoạch hình vành đai, hai bên trồng lê trắng tạo bóng mát và hương thơm.",
          "Nội thành: Khu cung điện, tự viện và kho tàng; trung tâm là Hồ Thủy Hoa hình tròn, chu vi 200 bước chân.",
        ],
      },

      /* ================= TINH NHUỆ ================= */

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Lê Hoa Thiết Kỵ - Cấp 3",
        content: [
          "Tuyển từ dân binh quanh thung lũng, huấn luyện tại Trang Viên Lê Ngọc, chuyên trinh sát và tuần tra các cửa ải, bảo vệ làng mạc. Trang bị khinh giáp bạc, mũ nhọn hình nụ lê, giáo dài linh hoạt và kiếm ngắn",
        ],
        image: "le-hoa-thiet-ky.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Lê Hoa Tinh Kỵ  - Cấp 4",
        content: [
          "Được chọn từ Thiết Kỵ tinh nhuệ, đào tạo tại Bạch Lê Các. Trước khi ra trận có nghi lễ dâng hoa lê thề trung nghĩa. Trang bị giáp xanh ngọc viền hoa lê, giáo cánh hoa và kiếm bạc.",
        ],
        image: "le-hoa-tinh-ky.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Lê Hoa Chiến Kỵ  - Cấp 5",
        content: [
          "Đội cận vệ hoàng cung, tuyến phòng thủ cuối cùng và cũng là mũi tiên phong. Tuyển từ Tinh Kỵ ưu tú nhất, mang trọng giáp bạc mạ vàng, hoa kiếm, thương Liễu Hương và phiêu thương dùng khi trinh sát.",
        ],
        image: "le-hoa-chien-ky.png",
      },
    ],
    castleImages: [
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-1.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-2.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-3.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-4.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-5.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/le-hoa-thanh-6.png`,
    ],
  },
  {
    id: CastleName.HoaPhuongThanh,
    logo: `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh.svg`,
    name: "Hỏa Phượng",
    background: `${GET_STATIC_IMAGE_URL}/assets/images/stories/hoa-phuong-bg-sm.png`,
    backgroundDetail: `${GET_STATIC_IMAGE_URL}/assets/images/stories/hoa-phuong-bg-sm.png`,
    titleContent: "Hỏa Phượng Thành: Biểu tượng của lửa và sự tái sinh",
    sections: [
      /* ================= ĐỊA THẾ ================= */
      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Vị trí địa lý và địa thế",
        variant: PlotVariantEnum.Primary,
        columns: 1,
        content: [
          "Hỏa Phượng Thành nằm ở cực nam Đại An, giữa cao nguyên Hồng Diệm hình thành từ núi lửa cổ với đá bazan, đất đỏ giàu sắt và mạch địa nhiệt dày đặc. Khí hậu khô hạn, ngày nóng gắt, đêm lạnh sâu, mưa chỉ vài tháng trong năm. Các khe núi phun khí nóng và hơi lưu huỳnh, ban đêm xuất hiện lửa xanh gọi là “Ma Trơi”.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Thời kỳ Cư dân Hỏa Tộc",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Trước khi có Hỏa Phượng Thành, vùng đất này đã có cư dân bản địa từ hàng nghìn năm - những người tự gọi mình là “Hỏa Tộc”. Họ thích nghi với môi trường khắc nghiệt, phát triển kỹ thuật khai thác địa nhiệt để nấu nướng, làm gốm và luyện kim thô sơ.",
          "Hỏa Tộc tôn thờ “Hỏa Thần” - vị thần chủ của lửa và đất, tin rằng ngọn lửa trong lòng đất là hơi thở của tổ tiên. Họ xây dựng những đền thờ nhỏ trên các miệng núi lửa, duy trì ngọn lửa thiêng không bao giờ tắt..",
        ],
      },
      {
        tab: PlotlineDetailTabType.Terrain,
        title: "Cuộc đại di dân thời Thái Tổ",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Năm Thái Tổ thứ 8, nội chiến phương Bắc khiến nhiều dân chúng phải di cư vào Nam. Một nhóm khoảng 300 hộ do võ tướng Đặng Văn Hỏa dẫn đầu lạc vào cao nguyên Hồng Diệm và nhận ra tiềm năng lớn về khoáng sản, luyện kim nên quyết định định cư.",
          "Theo truyền thuyết, năm Thái Tông thứ 3, núi Hồng Diệm phun trào dữ dội, đe dọa hủy diệt cộng đồng. Trong cơn nguy cấp, thầy pháp Hỏa Minh của Hỏa Tộc thực hiện nghi lễ Phượng Hỏa Tế, hiến thân xuống miệng núi lửa. Sau đó, núi lửa kỳ lạ ngừng phun.",
          "Nơi Hỏa Minh hy sinh được dựng Phượng Tổ Tháp, trở thành nền móng của Hỏa Phượng Thành. Ông được tôn là Phượng Tổ, tổ tiên khai sáng của vùng đất này.",
        ],
      },

      /* ================= XÃ HỘI ================= */
      {
        tab: PlotlineDetailTabType.Society,
        title: "Hội Đồng Hỏa Tộc",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Hỏa Phượng Thành không do một người cai trị mà được điều hành bởi Hội Đồng Hỏa Tộc, gồm năm dòng họ: Hỏa Luyện (thợ rèn), Hỏa Khai (thợ mỏ), Hỏa Tế (thầy pháp), Hỏa Vệ (dân quân) và Hỏa Thương (thương gia). Mỗi tộc cử một Hỏa Trưởng; các quyết định lớn cần ít nhất 4/5 người đồng thuận, chức danh được bầu theo uy tín và năng lực.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Quan hệ với triều đình Đại An",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Sau nhiều lần can thiệp bất thành, năm Thánh Tông 15 (1454), triều đình công nhận Hỏa Phượng Thành là phụ trấn đặc quản: tự trị nội chính, miễn thuế nông nghiệp, đổi lại nộp cống vũ khí và khoáng sản hằng năm.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Kinh tế và thương mại",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "hành được xây theo mô hình tháp – cầu – hầm. Chín tháp bazan (15–30 m) giữ các chức năng hành chính, tôn giáo, quân sự và sản xuất; trung tâm là Tháp Cửu Diệm. Các tháp nối bằng cầu treo, bên dưới là địa đạo mát mẻ. Vật liệu chính là Thôn Hỏa Thạch cách nhiệt, kết hợp hệ thống thông gió đối lưu tự nhiên.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Kinh tế – thủ công",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Thành nổi tiếng với khoáng sản quý: hồng ngọc, pha lê lửa và quặng thép đỏ. Nghề truyền thống gồm luyện kim địa nhiệt, chế tác đá quý tinh xảo và đúc đồng nghệ thuật.",
        ],
      },

      {
        tab: PlotlineDetailTabType.Society,
        title: "Văn hóa – tín ngưỡng",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Người dân thờ Phượng Hoàng – biểu tượng tái sinh qua lửa. Mỗi nhà có bàn thờ Phượng Tổ với Hỏa Tâm (lửa thiêng), Phượng Linh (tượng đồng) và Hỏa Thạch (đá núi). Lễ hội lớn nhất là Hỏa Phượng Niết Bàn vào đông chí, với nghi thức thắp lửa toàn thành, múa Hỏa Phụng, hợp nhất ngọn lửa và lễ tái sinh đón năm mới. Âm nhạc đặc trưng gồm trống đá, Hỏa Phụng Vũ Khúc và Hỏa ca ca ngợi sức sống kiên cường.",
        ],
      },

      /* ================= BIÊN PHÒNG ================= */
      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Chiến thuật “Hỏa Địa”",
        variant: PlotVariantEnum.Secondary,
        columns: 2,
        content: [
          "Do địa hình đặc biệt, Hỏa Phượng Thành phát triển hệ thống phòng thủ độc đáo dựa trên việc tận dụng nhiệt độ cao và địa hình phức tạp:",
          "Bẫy nhiệt: Đào hầm dẫn khí nóng từ mạch địa nhiệt để tạo thành “tường lửa” vô hình cản trở kẻ thù.",
          "Pháo đá: Sử dụng áp suất từ hơi nước nóng để bắn đá nóng đỏ về phía địch, gây cháy và thiệt hại lớn.",
          "Chiến thuật rút lui ngầm: Khi bị bao vây, dân quân có thể rút xuống hệ thống địa đạo và di chuyển đến các tháp khác mà không bị phát hiện",
        ],
      },

      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Dân quân Hỏa Vệ",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Không có quân đội chính quy, Hỏa Phượng Thành dựa vào hệ thống dân quân do Hỏa Vệ Tộc tổ chức. Mỗi nam giới từ 16-50 tuổi đều phải tham gia huấn luyện quân sự 2 ngày/tháng.",
        ],
      },

      {
        tab: PlotlineDetailTabType.BorderGuard,
        title: "Vũ khí đặc trưng của dân quân Hỏa Phượng",
        variant: PlotVariantEnum.Secondary,
        columns: 1,
        content: [
          "Hỏa kiếm: Thanh kiếm bằng thép đỏ, có rãnh chứa dầu có thể đốt cháy",
          "Hoả giáo: Giáo dài có đầu nhọn bằng thép, cuốn vải tẩm dầu có thể châm lửa",
          "Súng Hỏa Mai: nòng súng làm bằng kim loại, thường là sắt hoặc đồng, một báng gỗ để tì vai và một bộ phận đánh lửa (cần điểm hỏa) gắn đá lửa",
        ],
      },

      /* ================= TINH NHUỆ ================= */

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Hỏa Phượng Binh - Cấp 3",
        content: [
          "Được tuyển chọn qua khảo nghiệm Thần Hỏa, Hỏa Phượng Binh là lực lượng hỏa lực tầm xa chủ lực, dùng hỏa mai áp chế đội hình địch. Họ mặc khinh giáp pha lê lửa sơn đỏ, đội mũ khảm đầu Phượng Hoàng, dùng hỏa mai thân gỗ nhuộm tro núi lửa. Trong lễ Phượng Hoàng Tái Sinh, họ trình diễn “Bão Lửa Phượng Hoàng” – loạt bắn tượng trưng cho sự hồi sinh.",
        ],
        image: "hoa-phuong-binh.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Tinh Binh Hỏa Phượng - Cấp 4",
        content: [
          "Tinh nhuệ nhất trong Hỏa Phượng Binh, được tôi luyện tại Huyết Phượng Lô để làm chủ hỏa lực trong điều kiện khắc nghiệt. Trang bị giáp thép lửa mạ bạc khảm pha lê, mũ Phượng gắn lông trắng và hỏa mai nòng dài cải tiến. Nhiệm vụ chính là áp chế chiến trường, hỗ trợ kỵ binh và ám sát tướng địch.",
        ],
        image: "tinh-binh-hoa-phuong.png",
      },

      {
        tab: PlotlineDetailTabType.Elite,
        columns: 1,
        variant: PlotVariantEnum.Secondary,
        title: "Vệ Thần Hỏa Phượng - Cấp 5",
        content: [
          "Vệ Thần Hỏa Phượng là cận vệ hoàng gia của Hỏa Phượng Thành, tuyển từ Tinh Binh Hỏa Phượng tinh nhuệ nhất, được truyền bí pháp Phượng Vũ Hỏa Thần để tăng độ chính xác và sức xuyên. Nhiệm vụ chính là bảo vệ Hoàng Thất và ám sát trọng yếu. Họ mặc giáp vàng khắc Phượng Hoàng Lửa, đội mũ lông đỏ thẫm, sử dụng Súng Thần Hỏa Phượng và kiếm rèn từ thép dung nham.",
        ],
        image: "ve-than-hoa-phuong.png",
      },
    ],
    castleImages: [
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-1.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-2.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-3.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-4.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-5.png`,
      `${GET_STATIC_IMAGE_URL}/assets/images/castles/hoa-phuong-thanh-6.png`,
    ],
  },
];
