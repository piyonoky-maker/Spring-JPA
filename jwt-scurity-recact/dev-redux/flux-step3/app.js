const createStore = (worker) => {
  let state;//{}, 0, 'str'
  // 구독 발행 모드를 위해 추가된 선언
  let handlers = []
  const send = (action) => {
    state = worker(state, action);
    handlers.forEach(handlers => handlers())
  };
  const subscribe = (handler) => {
    handlers.push(handler)
  }
  const getState = () => state;
  // ✅ store가 외부에 제공하는 API (send, getState, subscribe)
  return {
    send,
    getState,
    subscribe
  };
}//end of createStore

//첫번째는 리덕스가 넘겨주는 state
//두번째 파라미터는 Action을 받아와야 된다.
const worker = (state = { count: 0 }, action = { type: '' }) => {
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

// ✅ store 생성: worker(상태 변경 규칙)를 주입해서 store를 만든다
const store = createStore(worker);
store.subscribe(() => {
  console.log(store.getState())
})

store.send({type: 'increase'})
//console.log(store.getState())
store.send({type: 'increase'})
store.send({type: 'decrease'})
store.send({type: 'reset'})
//console.log(store.getState())//subscribe호출될 때 그 안에서 상태값을 출력
/*

*/