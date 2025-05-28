import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { removeOrder } from "./orderSlice";

export const useOrder = () => {
  const dispatch = useDispatch();

  const { order } = useSelector((state: RootState) => state.jennysGlowOrder);

  const clearOrder = () => dispatch(removeOrder());

  return { order, clearOrder };
};
