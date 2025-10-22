import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    item: JSON.parse(localStorage.getItem("carts")) || []
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addCourse: (state, action) => {
            const existingItem = state.item.find(item => item.id === action.payload.id);
            
            if (existingItem) {
                // If item already exists, increment quantity instead of adding duplicate
                existingItem.qty += 1;
            } else {
                // If item doesn't exist, add it with quantity 1
                state.item.push({ ...action.payload, qty: 1 });
            }
            localStorage.setItem("carts", JSON.stringify(state.item));
        },
        incrementQty: (state, action) => {
            const index = state.item.findIndex(i => i.id === action.payload);
            if (index !== -1) state.item[index].qty += 1;
            localStorage.setItem("carts", JSON.stringify(state.item));
        },
        decrementQty: (state, action) => {
            const index = state.item.findIndex(i => i.id === action.payload);
            if (index !== -1 && state.item[index].qty > 1) {
                state.item[index].qty -= 1;
            } else if (index !== -1 && state.item[index].qty === 1) {
                state.item.splice(index, 1);
            }
            localStorage.setItem("carts", JSON.stringify(state.item));
        },
        removeItem: (state, action) => {
            state.item = state.item.filter(i => i.id !== action.payload);
            localStorage.setItem("carts", JSON.stringify(state.item));
        }
    }
});

export const { addCourse, incrementQty, decrementQty, removeItem } = cartSlice.actions;
export default cartSlice.reducer;