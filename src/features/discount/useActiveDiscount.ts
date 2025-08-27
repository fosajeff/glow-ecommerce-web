import { useContext } from "react";
import { ActiveDiscountContext } from "./ActiveDiscountContext";

const useActiveDiscount = () => useContext(ActiveDiscountContext);

export default useActiveDiscount;
