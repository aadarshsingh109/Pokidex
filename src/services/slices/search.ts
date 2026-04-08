import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";

const searchSLice = createSlice({
    name : "search",
    initialState : {search : ""},
    reducers : {
        setSearch : (state, action:PayloadAction<string>)=>{
            state.search = action.payload
        },
    }
})
export const { setSearch } = searchSLice.actions
export default searchSLice.reducer