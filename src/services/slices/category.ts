import { createSlice } from "@reduxjs/toolkit";

const categorySlice = createSlice({
    name: "category",
    initialState: {category: false},
    reducers:{
        setTrue: (state)=>{state.category = true},
        setFalse: (state)=>{state.category = false}
    }
})
export const{setTrue, setFalse} = categorySlice.actions
export default categorySlice.reducer;
