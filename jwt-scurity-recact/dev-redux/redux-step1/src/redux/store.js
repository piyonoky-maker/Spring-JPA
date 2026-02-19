import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice'
// store안에 counter라는 state공간을 만들고
//그 공간에 상태 변경은 counterReducer가 담당한다.
export const store = configureStore({
  //
  reducer: {
    counter: counterReducer
  }
})