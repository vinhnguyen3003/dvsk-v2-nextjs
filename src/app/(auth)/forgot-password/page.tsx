import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import MainHeader from "@/components/headers/MainHeader";
import { FormForgotPassword } from "./components/FormForgotPassword";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="lg:hidden">
        <MainHeader />
        <div className="flex min-h-screen justify-center lg:hidden">
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormForgotPassword />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}/assets/images/auth/forget-password-bg.png)`}
        layoutTitle={"Đừng lo — chúng tôi sẽ giúp bạn khôi phục"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormForgotPassword />}
          />
        }
      />
    </>
  );
}
