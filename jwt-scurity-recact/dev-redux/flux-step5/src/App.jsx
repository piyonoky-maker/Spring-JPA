import { useDispatch, useSelector } from "react-redux"
import { increase, decrease, reset } from "./store/counterSlice"

const App = () => {
  // 상태 (state.count) 값 변경 요청 하는 경우의 수 3가지
  const dispatch = useDispatch()  // 상태값 변경요청
  const count = useSelector(state => state.counter.count)
  console.log(count) 
  return (
    <>
      <h2>리덕스 툴킷 변환 코드</h2>
      <p>현재 카운트 값<b>&nbsp;{count}</b></p>
      <hr/>
      <button onClick={() => dispatch(increase())}>증가</button>
      <button onClick={() => dispatch(decrease())}>감소</button>
      <button onClick={() => dispatch(reset())}>초기화</button>
    </>
  )
}

export default App

/*
@reduxjs/toolkit도 redux원리를 그대로 사용함
dispatch -> redicer -> state갱신 -> subscribe 알림
RTK은 원리를 따르면서도 덜 실수하게 해줌
- useSelectore는 store의 state를 구독하는 것과 동일
- useDispatch는 파라미터를  통해서 사용자의 시그널( action.type )을 전송해줌
*/