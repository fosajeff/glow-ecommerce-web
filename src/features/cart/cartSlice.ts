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
    addItem: (state, action: PayloadAction<Omit<CartItem, "id">>) => {
      const existingItem = state.items.find(
        (item) => item.stockId === action.payload.stockId
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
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

    // Merge local cart with server cart after login
    mergeCart: (state, action: PayloadAction<CartItem[]>) => {
      const serverItems = action.payload;
      const localItems = state.items;

      // Create a map of items by stockId for quick lookup
      const mergedItemsMap = new Map<string, CartItem>();

      // Add all server items first
      serverItems?.forEach((item) => {
        mergedItemsMap.set(item.stockId, item);
      });

      // Merge local items, adding quantities if stockId exists
      localItems.forEach((localItem) => {
        const existingItem = mergedItemsMap.get(localItem.stockId);
        if (existingItem) {
          existingItem.quantity += localItem.quantity;
        } else {
          mergedItemsMap.set(localItem.stockId, localItem);
        }
      });

      // Convert back to array
      state.items = Array.from(mergedItemsMap.values());
    },
  },
});

export const {
  addItem,
  removeItem,
  updateItemQuantity,
  clearCart,
  mergeCart,
  setCartItem,
} = cartSlice.actions;

export default cartSlice.reducer;
