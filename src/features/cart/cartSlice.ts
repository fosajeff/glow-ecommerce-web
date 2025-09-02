// features/cart/cartSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: string;
  stockId: string;
  stockName: string;
  stockPrice: number;
  quantity: number;
  currency: string;
  stock: {
    id: string;
    name: string;
    images: string[];
    quantity: number;
    weight: number;
    price: number;
    currency: string;
    description: string;
  };
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Set items to wishlist
    setCartItem: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },
    // Add item to cart or increase quantity if already exists
    // addItem: (state, action: PayloadAction<Omit<CartItem, "id">>) => {
    //   const existingItem = state.items.find(
    //     (item) => item.stockId === action.payload.stockId
    //   );

    //   if (existingItem) {
    //     existingItem.quantity += action.payload.quantity;
    //   } else {
    //     state.items.push({
    //       ...action.payload,
    //       id: `local-${Date.now()}`,
    //     });
    //   }
    // },
    addItem: (state, action: PayloadAction<Omit<CartItem, "id">>) => {
      const existingIndex = state.items.findIndex(
        (item) => String(item.stockId) === String(action.payload.stockId)
      );

      if (existingIndex !== -1) {
        state.items[existingIndex].quantity += action.payload.quantity;
      } else {
        state.items.push({
          ...action.payload,
          id: `local-${Date.now()}`,
        });
      }
    },

    // Remove item from cart or decrease quantity
    removeItem: (
      state,
      action: PayloadAction<{ stockId: string; quantity: number }>
    ) => {
      const existingItem = state.items.find(
        (item) => item.stockId === action.payload.stockId
      );

      if (!existingItem) return;

      if (existingItem.quantity <= action.payload.quantity) {
        state.items = state.items.filter(
          (item) => item.stockId !== action.payload.stockId
        );
      } else {
        existingItem.quantity -= action.payload.quantity;
      }
    },

    // Update item quantity directly
    updateItemQuantity: (
      state,
      action: PayloadAction<Omit<CartItem, "id">>
    ) => {
      const existingItem = state.items.find(
        (item) => item.stockId === action.payload.stockId
      );

      if (existingItem) {
        existingItem.quantity = action.payload.quantity;
      } else {
        state.items.push({
          ...action.payload,
          id: `local-${Date.now()}`,
        });
      }
    },

    // Clear the entire cart
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addItem,
  removeItem,
  updateItemQuantity,
  clearCart,
  setCartItem,
} = cartSlice.actions;

export default cartSlice.reducer;
