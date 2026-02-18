import { createSlice } from "@reduxjs/toolkit";
import TotalAmount from "../component/TotalAmount";



const initialState = {   // we have to set the initial state
  cart: [],
  items: [],
  totalQuantity:0,
  totalAmount:0
};
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setItems(state,action){ // so by using this the payload data will store to the state value
        state.items=action.payload
        // state.cart=action.payload
    }
  },
});
export const {setItems}=cartSlice.actions

export default cartSlice.reducer;