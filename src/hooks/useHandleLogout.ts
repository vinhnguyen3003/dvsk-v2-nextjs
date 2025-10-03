import { useRouter } from "next/navigation";
import { useBoundActions } from "./useBoundActions";
import { ACCESS_TOKEN } from "@/constants/auth";
import { isProduction } from "@/constants/commons";
import Cookie from "js-cookie";

const useHandleLogOut = () => {
  const router = useRouter();
  const { clearAuthenticationProps } = useBoundActions();

  const handleSignOut = () => {
    try {
      Cookie.remove(ACCESS_TOKEN);
      clearAuthenticationProps();
      router.push("/home");
      window.location.reload();
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  return handleSignOut;
};

export default useHandleLogOut;
