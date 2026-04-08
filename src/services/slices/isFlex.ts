import { createSlice } from "@reduxjs/toolkit";

const isFlexslice = createSlice({
    name: "isFlex",
    initialState: {isFlex : false},
    reducers : {
        setTrue: (state)=>{ state.isFlex = true},
        setFalse: (state)=>{ state.isFlex = false}
    }
})
export const {setTrue, setFalse} = isFlexslice.actions
export default isFlexslice.reducer