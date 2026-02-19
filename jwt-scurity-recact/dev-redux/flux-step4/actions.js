import { DECREASE, INCREASE, RESET } from "./action-type.js";
import { actionCreator } from "../flux-step4/redux.js";

// 함수를 만드는 코드
 export const increase = actionCreator(INCREASE);
 export const decrease = actionCreator(DECREASE);
 export const reset = actionCreator(RESET);