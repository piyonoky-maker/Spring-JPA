// ✅ createStore: "상태(state)를 저장하고 관리하는 객체(store)"를 만들어주는 함수
// - worker: 상태를 업데이트하는 규칙(= reducer 역할)을 가진 함수
const createStore = (worker) => {
  // ✅ state는 store 내부에만 존재하는 "현재 상태"
  // - 바깥에서 직접 수정/접근 못 하게 숨김(캡슐화)
  // - 이게 가능한 이유가 "클로저(closure)"
  let state;
  
  // ✅ send: 상태 변경을 발생시키는 함수 (Redux의 dispatch 느낌)
  // - 현재 state를 worker에게 전달해서 "새 state"를 반환받음
  // - 그 새 state로 store의 state를 교체함
  const send = () => {
    state = worker(state);
  };

  // ✅ getState: 현재 상태를 조회하는 함수
  // - 외부에서 state를 직접 만지지 못하게 하고
  // - 읽기만 가능하게 접근 통로를 제공함
  const getState = () => state;

  // ✅ store가 외부에 제공하는 API (send, getState)
  return {
    send,
    getState,
  };
};

// ✅ worker: 상태를 "어떻게" 바꿀지 정해주는 규칙 함수 (reducer 역할)
// - state가 undefined로 들어오면 기본값 { count: 0 } 사용
//   (처음 실행할 때 state가 비어있을 수 있으니까 안전장치)
const worker = (state = { count: 0 }) => ({
  // ✅ 불변성 유지:
  // - 기존 state 객체를 직접 수정하지 않고
  // - 복사본을 만들고 변경할 값만 덮어쓰기
  ...state,   // 스프레드 연산자

  // ✅ count를 1 증가한 새 상태를 반환
  count: state.count + 1,
});

// ✅ store 생성: worker(상태 변경 규칙)를 주입해서 store를 만든다
const store = createStore(worker);

// ✅ 1번째 상태 변경
store.send();                 // state: { count: 1 }
console.log(store.getState()); // { count: 1 }

// ✅ 2번째 상태 변경
store.send();                 // state: { count: 2 }
console.log(store.getState()); // { count: 2 }

// ✅ 3번째 상태 변경
store.send();                 // state: { count: 2 }
console.log(store.getState()); // { count: 2 }

// ✅ 4번째 상태 변경
store.send();                 // state: { count: 2 }
console.log(store.getState()); // { count: 2 }

/*
실습 목표 (Practice Objectives)
Store(저장소) 개념 이해
앱의 "상태(state)"를 한 곳에서 보관하는 구조를 이해한다.

Reducer(worker) 역할 이해
기존 상태(state)를 받아서 **새 상태(new state)**를 만들어 반환하는 "상태 변경 함수"의 원리를 이해한다.

불변성(immutability) 기초
...state로 기존 state를 복사한 뒤 변경값만 덮어써서 새 객체를 반환하는 이유를 설명할 수 있다.

클로저(closure)로 상태 숨기기
state가 함수 밖에서 직접 접근되지 않고, send()/getState()로만 다뤄지는 구조(캡슐화)를 이해한다.

상태 변화 흐름 추적
send() 호출 → worker(state) 실행 → state 갱신 → getState()로 확인
이 흐름을 코드로 추적할 수 있다.

*/