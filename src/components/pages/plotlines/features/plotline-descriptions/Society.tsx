import React from "react";

const Society = () => {
  return (
    <div className="mt-10 space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-lg border border-solid border-neutral-700 bg-neutral-900 p-6 text-neutral-200">
          <h3 className="font-garamond font-bold text-[#EDCC7F]">
            Hệ thống Viện Đồng Tộc
          </h3>

          <p className="font-garamond text-sm font-normal text-neutral-200">
            Sau trận chiến lịch sử chống liên quân Lạc Khương vào năm Thánh Tông
            thứ 18, triều đình thành lập “Viện Đồng Tộc” - một cơ quan đặc biệt
            chỉ có tại Tây Quang. Viện do một Đồng tri là 1 viên quan từ Ngũ
            Phẩm trở lên, kết hợp với bốn Phó tri đại diện cho bốn dân tộc:
            Kinh, Túc, Lạp, Chiêu Lan.
          </p>

          <p className="mt-4 font-garamond text-sm font-normal text-neutral-200">
            Các quyết định lớn phải được thông qua “Hội nghị Tứ tộc”, tổ chức
            vào mỗi ngày sóc vọng (mùng 1 và 15 âm lịch). Điều này tạo nên một
            mô hình quản lý độc đáo, vừa duy trì quyền uy trung ương vừa tôn
            trọng tự chủ của các cộng đồng.
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-lg border border-solid border-neutral-700 bg-neutral-900 p-6 text-neutral-200">
          <h3 className="font-garamond font-bold text-[#EDCC7F]">
            Kinh tế và thương mại
          </h3>

          <p className="font-garamond text-sm font-normal text-neutral-200">
            Tây Quang trở thành trung tâm trao đổi giữa vùng nông nghiệp phía
            đông và các vùng du mục phía tây. Chợ Tứ Tộc họp vào các ngày 3, 8,
            13, 18, 23, 28 âm lịch, buôn bán từ lúa gạo, vải lụa đến ngựa, cừu,
            thảo dược quý hiếm.
          </p>

          <p className="mt-4 font-garamond text-sm font-normal text-neutral-200">
            Đặc sản nổi tiếng của Tây Quang là “tằm Túc” (loại tằm đặc biệt của
            người Túc nuôi bằng những lá dâu mọc ven sông Mê Xuyên), “Sâm Kim
            Ngưu” (người Lạp khai thác ở bên sườn núi Ngưu Vĩ), và “tinh dầu
            Chiêu” ( được người Chiêu Lan chiết xuất từ các loài thực vật rừng
            Tùng Bạch).
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-lg border border-solid border-neutral-700 bg-neutral-900 p-6 text-neutral-200">
        <h3 className="font-garamond font-bold text-[#EDCC7F]">
          Lễ hội Quang Minh
        </h3>

        <p className="font-garamond text-sm font-normal text-neutral-200">
          Tây Quang Thành tọa lạc tại vùng biên giới phía tây Đại An quốc, nằm
          trong lòng thung lũng hiểm trở nơi rừng Tùng Bạch giao thoa với dãy
          núi Ngưu Vi và dòng sông Mê Xuyên uốn lượn. Thung lũng này được bao
          quanh bởi những vách đá dựng đứng, chỉ có ba lối vào chính: từ Thần
          Long Quan về phía đông, Đèo Ngưu Vi về phía nam, và Cửa Mê Xuyên về
          phía bắc. Địa thế “một phu đương quan, vạn phu mạc mở” khiến nơi đây
          trở thành cửa ngõ chiến lược ngăn cách Đại An với các bộ tộc phương
          Tây.
        </p>
      </div>
    </div>
  );
};

export default Society;
