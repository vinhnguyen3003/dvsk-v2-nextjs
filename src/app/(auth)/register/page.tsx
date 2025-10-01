import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { HeaderAuth } from "../components/Header";
import { HeaderMobileAuth } from "../components/Header/HeaderMobileAuth";
import { LayoutAuth } from "../components/LayoutAuth";
import { LayoutAuthForm } from "../components/LayoutAuthForm";
import { FormRegister } from "./components/FormRegister";

export default function RegisterPage() {
  return (
    <>
      <HeaderMobileAuth />
      <div className="mt-20 flex items-center justify-center lg:hidden">
        <LayoutAuthForm header={<HeaderAuth />} body={<FormRegister />} />
      </div>

      <LayoutAuth
        urlBackground={`url('${GET_STATIC_IMAGE_URL}/images/auth/background-auth-register.jpg')`}
        layoutTitle={"Xưng danh tướng sĩ — đăng ký ngay để nhập doanh"}
        renderLayoutForm={
          <LayoutAuthForm header={<HeaderAuth />} body={<FormRegister />} />
        }
      />
    </>
  );
}
