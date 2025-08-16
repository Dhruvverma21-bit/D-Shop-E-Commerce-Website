import { createSlice } from "@reduxjs/toolkit";

const cartslice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        AddItem:(state,action)=>{
            state.push(action.payload)
        },
        RemoveItems:(state,action)=>{
            return state.filter((item)=>(
                item.id!==action.payload
            ))
        }
    }
})

export const{AddItem,RemoveItems}=cartslice.actions
export default cartslice.reducer