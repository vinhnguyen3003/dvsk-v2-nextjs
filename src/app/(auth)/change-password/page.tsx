import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import MainHeader from "@/components/headers/MainHeader";
import { FormChangePassword } from "./components/FormChangePassword";

export default function ChangePasswordPage() {
  return (
    <>
      <div className="lg:hidden">
        <MainHeader />
        <div className="flex items-center justify-center lg:hidden">
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormChangePassword />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}/assets/images/auth/register-dvsk-bg.png)`}
        layoutTitle={"Đổi mật khẩu mọi lúc để bảo vệ tài khoản an toàn"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormChangePassword />}
          />
        }
      />
    </>
  );
}
