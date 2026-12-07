import { createSlice } from "@reduxjs/toolkit";

const cartslice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalprice: 0,
  currency: "INR",
  },
  reducers: {
    setItem: (state, action) => {
        state.items = action.payload.items || [];
  state.totalprice = action.payload.totalprice || 0;
  state.currency = action.payload.currency || "INR";
    },
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    incrementcartitems: (state, action) => {
      const { productId, varientId } = action.payload;

      state.items = state.items.map((item) => {
        if (item.product._id === productId && item.varient == varientId) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      });
    },

   decreasecartitem: (state, action) => {
  const { productId, varientId } = action.payload;

  state.items = state.items.map((item) => {
    if (
      item.product._id === productId &&
      item.varient == varientId &&
      item.quantity > 1
    ) {
      return { ...item, quantity: item.quantity - 1 };
    } else {
      return item;
    }
  });
},
  },
});

export const { setItem, addItem, incrementcartitems,decreasecartitem } = cartslice.actions;
export default cartslice.reducer;
