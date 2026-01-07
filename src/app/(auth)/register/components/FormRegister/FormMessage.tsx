import { useRouter } from "next/navigation";

import { cn } from "@/utils";
import { Button } from "@/components/ui/Button";
import { CountdownResend } from "@/components/commons/CountdownResend";
import { resendEmail } from "@/apis/authentication.api";
import { handleShowMessage } from "@/helpers/error-code";
import useShowToastMessage from "@/hooks/useShowToastMessage";
import { ReactNode } from "react";
import { useReCaptcha } from "next-recaptcha-v3";

interface Props {
  email: string;
  renderButton?: ReactNode;
}

export const FormMessage = (props: Props) => {
  const { email, renderButton } = props;

  const { executeRecaptcha } = useReCaptcha();

  const router = useRouter();

  const { showErrorMessage, showSuccessMessage } = useShowToastMessage();

  const handleResendEmail = async () => {
    const token = await executeRecaptcha("resend_email");

    const res = await resendEmail(email, token);

    if (!res.success) {
      showErrorMessage({
        errorCode: handleShowMessage(res.code),
      });
      return;
    }

    showSuccessMessage({
      description: "Mail xác minh đã được gửi, vui lòng kiểm tra email!",
    });
  };

  return (
    <section className="flex h-full flex-col justify-between">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">
          Chào mừng tới Đại Việt Sử Ký - Tài khoản của bạn đã sẵn sàng
        </h2>

        <div>
          <p className="text-base">
            Vui lòng kiểm tra email của bạn để xác minh tài khoản và mở khóa
            quyền truy cập vào các cơ hội đầu tư.
          </p>

          <p className="text-base">
            Sau khi xác minh thành công, bạn có thể đăng nhập và bắt đầu khám
            phá những dự án bất động sản cao cấp được tuyển chọn dành riêng cho
            cộng đồng nhà đầu tư của chúng tôi.
          </p>
        </div>

        <CountdownResend onResend={handleResendEmail} />
      </div>

      {renderButton ? (
        renderButton
      ) : (
        <Button
          onClick={() => router.push("/login")}
          className={cn(
            "h-fit rounded-lg px-6 py-4 text-base font-semibold",
            "bg-red-700 text-neutral-100 hover:bg-red-800",
          )}
        >
          Trở lại đăng nhập
        </Button>
      )}
    </section>
  );
};
