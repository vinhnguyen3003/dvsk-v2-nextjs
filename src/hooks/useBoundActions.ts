import { bindActionCreators } from "redux";
import { useAppDispatch } from "@/hooks/store";
import { clearHeaderProps, setHeaderProps } from "@/reduxs/HeaderSlice";

export const useBoundActions = () => {
  const dispatch = useAppDispatch();

  return bindActionCreators(
    {
      // Header
      setHeaderProps,
      clearHeaderProps,
    },
    dispatch,
  );
};
