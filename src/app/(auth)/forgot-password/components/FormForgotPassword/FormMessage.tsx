import { useRouter } from "next/navigation";

import { cn } from "@/utils";
import { Button } from "@/components/ui/Button";

export const FormMessage = () => {
  const router = useRouter();

  return (
    <section className="flex flex-col gap-20">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">Khôi phục mật khẩu</h2>

        <p className="text-base">
          Yêu cầu khôi phục mật khẩu của bạn đã được xử lý thành công. Vui lòng
          kiểm tra email để nhận thông báo xác nhận, trong đó có mật khẩu mặc
          định của bạn
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-sm">
          <span className="text-sm font-semibold">Lưu ý:</span> Mật khẩu này
          được hệ thống tự động tạo ra. Vì lý do bảo mật, chúng tôi khuyến nghị
          bạn đăng nhập ngay và đổi sang một mật khẩu mới, an toàn hơn.
        </p>

        <Button
          onClick={() => router.push("/login")}
          className={cn(
            "h-full rounded-lg px-6 py-4 text-base font-semibold",
            "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
        >
          Quay lại đăng nhập
        </Button>
      </div>
    </section>
  );
};
