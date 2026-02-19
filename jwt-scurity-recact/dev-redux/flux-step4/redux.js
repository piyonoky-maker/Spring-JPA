// 타입만 넘기는 경우 보다는 값도 같이 넘겨야 하는 경우가 많음
// 두번째 파라미터에 payload추가함
// 커링함수: 함수의 인자가 여러개 있을때 가각의 인자를 할당 하는 
// 여러개의 내부   함수로 쪼개는 것
export const actionCreator = type => payload => ({  
  type,
  payload
})

export const createStore = (reducer) => {//worker라는 이름을 reducer로 바꿈
  let state;//{}, 0, 'str'
  // 구독 발행 모드를 위해 추가된 선언
  let handlers = []
  const dispatch = (action) => {
    state = reducer(state, action);
    handlers.forEach(handlers => handlers())
  };
  const subscribe = (handler) => {
    handlers.push(handler)
  }
  const getState = () => state;
  // ✅ store가 외부에 제공하는 API (send, getState, subscribe)
  return {
    dispatch,
    getState,
    subscribe
  };
}//end of createStore