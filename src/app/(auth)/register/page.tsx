import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import { FormRegister } from "./components/FormRegister";
import MainHeader from "@/components/headers/MainHeader";

export default function RegisterPage() {
  return (
    <>
      <div className="lg:hidden">
        <MainHeader />
        <div className="mt-20 flex items-center justify-center lg:hidden">
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormRegister />}
          />
        </div>
      </div>

      <LayoutAuth
        urlBackground={`url(${GET_STATIC_IMAGE_URL}assets/images/auth/register-dvsk-bg.png)`}
        layoutTitle={"Xưng danh tướng sĩ — đăng ký ngay để nhập doanh"}
        renderLayoutForm={
          <LayoutAuthForm
            header={
              <HeaderAuth
                srcImage={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              />
            }
            body={<FormRegister />}
          />
        }
      />
    </>
  );
}
