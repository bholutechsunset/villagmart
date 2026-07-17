import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name:"user",
    initialState:"",
    reducers:{
        createUser:()=>{
            console.log("create user")
        },
        updateUser:()=>{
            console.log("updateUser")
        }
    }
})

export const { createUser,updateUser} = userSlice.actions
export default userSlice.reducer