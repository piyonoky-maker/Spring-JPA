import { createSlice } from "@reduxjs/toolkit";
//상태 관리를 위해서 변수 선언
const initialState = { count: 0 };

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers:{
        increase: (state) => {
            state.count += 1;    
        },
        decrease: (state) => {
            state.count -= 1;    
        },
        reset: (state) => {
            state.count = 0;    
        }
    }
});

// action 자동생성 ( 기존 actions.js 역할 )
export const { increase, decrease, reset } = counterSlice.actions;
// reducer export ( 기존 reducer.js 역할 )
export default counterSlice.reducer;