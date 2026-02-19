const createStore = (worker) => {
  let state;//{}, 0, 'str'
  // 구독 발행 모드를 위해 추가된 선언
  let handlers = []

  const send = () => {
    state = worker(state);
  };
  // 구독 발행 모델을 위해 추가된 함수
  // 파라미터로는 함수를 받아온다.-> handler
  // 구독기를 구현하는 함수임. 
  const subscribe = (handler) => {
    //파라미터에 선언된 함수가 호출되지는 않음.
    //왜냐면 데이터가 바뀔 때 이 걸 호출하는 코드가 createStore에 없음.
    //그러면 이 코드를 어디에 추가하면 될까? 데이터가 어디서 바뀌나요?
    //worker가 return하고 나서 데이터가 바뀜.
    //그 때 handlers안에 있는 handler들을 호출해주면 됨.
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
//첫번째 파라미터는 리덕스가 넘겨주는 state가 넘어올 것이고
//두번째 파라미터는 Action객체가 넘어옴. 즉 어떤 일을 해 라고 하는
//정보가 들어있는 객체가 넘어오는 걸로 약속되어 있음. 
const worker = (state = { count: 0 }) => ({
  ...state,
  count: state.count + 1,
})//end of worker

// ✅ store 생성: worker(상태 변경 규칙)를 주입해서 store를 만든다
const store = createStore(worker);
/*
데이터가 바뀔 때 마다 이 구독기가 호출되어짐
subscribe파라미터에 선언된 함수가 handler에 치환됨. 그리고 배열에도 추가됨.
그런데 subscribe파라미터에 선언된 함수가 호출되지는 않음
왜냐면 데이터가 바뀔 때 이걸 호출하는 코드가 createStore에 없음.
그래서 이 코드를 어디다 추가하면 될까? 데이터가 어디서 바뀌는지를 생각해 보면
worker가 리턴하고 나서 데이터가 변함.
그 때 handlers안에 handler들을 호출해주면 됨. 
*/
store.subscribe(() => {
  console.log(store.getState())
})

store.send()
console.log(store.getState())//subscribe호출될 때 그 안에서 상태값을 출력
store.send()
console.log(store.getState())//subscribe호출될 때 그 안에서 상태값을 출력
/*
다른 컴포넌트에서 그 데이터가 바뀐지 어떻게 할고서 getState()를 호출할까요?
그건 불가능함.
그래서 이런 방법으로는 데이터가 바뀌었다는 걸 인지하고 데이터를 읽을 타이밍을 잡기가 어렵다.
그래서 그런 부분들을 제공해 줘야 되는데 이것을 구독 발행 모델을 통해서 해 보자.
pub and subscribe라는 내가 어떤 함수를 줄테니 즉 구독할 테니 데이터가 바뀌면 
그 함수를 호출해줘. 즉 발행해줘 라는 모델이 구독 발행모델임.
일단 외부로 부터 함수를 받아와야 하고 여러 개의 함수가 구독을 할 수 있을테니
당연히 그 구독 함수들을 배열에 저장해 놓으면 됨.
그래서 구독기를 handler라고 했음.

Action이라고 하는 박스가 이 worker한테 전해주는 뭘 바꿔라고 하는 힌트를 담고 있는 객체임
그래서 Action을 받아야 함.
이것은 테크닉이라기 보다는 Redux가 만들어 놓은 컨벤션(즉 관습, 조약) 임.
*/