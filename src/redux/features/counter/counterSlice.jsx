import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    //name of the slice
    name: "counter",
    //initial State
    initialState: {
        value: 0
    },
    reducers: {
        increment: (state) => {
            state.value = state.value + 1;   //state is directly mutated
        },
        decrement: (state) => {
            state.value = state.value - 1;
        },
        reset: (state) => {
            state.value = 0;
        }

    }
})
// 3 export statement
export const { increment, decrement, reset } = counterSlice.actions //Export reducers
export const selectCount = (state) => state.counter.value // export the selector
export default counterSlice.reducer; //export the total reducer


