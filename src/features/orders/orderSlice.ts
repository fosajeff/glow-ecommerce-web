import { Order } from "@/utils/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IOrderState {
  order: Order | null;
}

const initialState: IOrderState = {
  order: null,
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setOrder(state, action) {
      state.order = action.payload;
    },
    removeOrder(state) {
      state.order = null;
    },
  },
});

export const { setOrder, removeOrder } = orderSlice.actions;
export default orderSlice.reducer;
