// features/wishlist/wishlistSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WishlistItem {
  id: string;
  stockId: string;
  stock: {
    id: string;
    name: string;
    images: string[];
    quantity: number;
    weight: number;
    currency: string;
    price: number;
    description: string;
  };
}

interface WishlistState {
  items: WishlistItem[];
}

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Set items to wishlist
    setWishlistItem: (state, action: PayloadAction<WishlistItem[]>) => {
      state.items = action.payload;
    },
    // Add item to wishlist
    addItem: (state, action: PayloadAction<Omit<WishlistItem, "id">>) => {
      const existingItem = state.items.find(
        (item) => item.stockId === action.payload.stockId
      );

      if (!existingItem) {
        state.items.push({
          ...action.payload,
          id: `local-${Date.now()}`,
        });
      }
    },

    // Remove item from wishlist
    removeItem: (state, action: PayloadAction<{ stockId: string }>) => {
      state.items = state.items.filter(
        (item) => item.stockId !== action.payload.stockId
      );
    },

    // Clear the entire wishlist
    clearWishlist: (state) => {
      state.items = [];
    },

    // Merge local wishlist with server wishlist after login
    mergeWishlist: (state, action: PayloadAction<WishlistItem[]>) => {
      const serverItems = action.payload;
      const localItems = state.items;

      // Create a set of server item stockIds for quick lookup
      const serverStockIds = new Set(serverItems.map((item) => item.stockId));

      // Filter local items to only those not already in server wishlist
      const itemsToAdd = localItems.filter(
        (localItem) => !serverStockIds.has(localItem.stockId)
      );

      // Combine server items with local items not already on server
      state.items = [...serverItems, ...itemsToAdd];
    },
  },
});

export const {
  addItem,
  removeItem,
  clearWishlist,
  mergeWishlist,
  setWishlistItem,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
