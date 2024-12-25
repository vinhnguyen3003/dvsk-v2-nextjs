import { bindActionCreators } from "redux";
import { useAppDispatch } from "@/hooks/store";
import { clearHeaderProps, setHeaderProps } from "@/reduxs/HeaderSlice";
import {
  clearCharacterProps,
  setCharacterProps,
} from "@/reduxs/CharacterSlice";

export const useBoundActions = () => {
  const dispatch = useAppDispatch();

  return bindActionCreators(
    {
      // Header
      setHeaderProps,
      clearHeaderProps,

      //Character
      setCharacterProps,
      clearCharacterProps,
    },
    dispatch,
  );
};
