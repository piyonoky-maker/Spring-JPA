//첫번째는 리덕스가 넘겨주는 state
//두번째 파라미터는 Action을 받아와야 된다.
export const reducer = (state = { count: 0 }, action = { type: '' }) => {
  switch(action.type){
    case "increase":
      return { ...state, count: state.count + 1 }
    case "decrease":
      return { ...state, count: state.count - 1 }
    case "reset":
      return { ...state, count: 0 }
    default:
      return { ...state }
  }//end of switch
}//end of worker