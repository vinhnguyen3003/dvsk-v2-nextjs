import React from "react";

const ReceiveWalletContent = () => {
  return (
    <div>
      <p className="text-xl font-semibold text-black lg:text-[32px]">
        Địa Chỉ Ví Nạp Mới
      </p>
      <p className="my-5 text-xs !leading-relaxed text-neutral700 lg:text-base">
        Để tiếp tục sử dụng dịch vụ một cách thuận tiện, chúng tôi sẽ cung cấp
        cho mỗi tài khoản một địa chỉ ví nạp mới. Điều này giúp đảm bảo các giao
        dịch của bạn được an toàn và cập nhật chính xác.
      </p>
      <p className="text-xs text-neutral700 lg:text-base">
        Vui lòng đọc và xác nhận trước khi nhận địa chỉ ví của bạn
      </p>
      <div className="mt-6 lg:mt-10">
        <p className="text-xs font-semibold text-black lg:text-base">
          Bằng việc tiếp tục, tôi xác nhận và đồng ý rằng:{" "}
        </p>
        <ul className="mt-4 flex list-inside list-disc flex-col gap-5 text-xs !leading-relaxed text-black lg:text-base">
          <li>
            Địa chỉ ví mới sẽ được sử dụng chỉ cho việc nạp tiền vào nền tảng.
          </li>
          <li>
            Tôi hiểu rằng việc cung cấp thông tin chính xác là cần thiết để đảm
            bảo an toàn cho các giao dịch của mình.
          </li>
          <li>
            Chúng tôi không chịu trách nhiệm cho bất kỳ tổn thất nào phát sinh
            do việc nhập sai thông tin ví khi nạp tiền.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ReceiveWalletContent;
