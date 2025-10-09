import { useRouter } from "next/navigation";
import { useBoundActions } from "./useBoundActions";
import { ACCESS_TOKEN } from "@/constants/auth";
import { isProduction } from "@/constants/commons";
import Cookie from "js-cookie";
import { useDisconnectWallet } from "./useDisconnectWallet";

const useHandleLogOut = () => {
  const router = useRouter();

  const handleDisconnect = useDisconnectWallet();
  const { clearAuthenticationProps } = useBoundActions();

  const handleSignOut = () => {
    try {
      handleDisconnect();
      Cookie.remove(ACCESS_TOKEN);
      clearAuthenticationProps();
      router.push("/home");
      // window.location.reload();
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  return handleSignOut;
};

export default useHandleLogOut;
