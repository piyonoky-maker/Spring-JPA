import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/counterSlice';

const App = () => {
  // 리덕스가 제공하는 훅을 이용해서 상태 읽어 오기
  // 내가 너를 구독 할테니 상태가 바뀌면 나를 호출해줘( 구독 발행 모델 )
  // state는 Redux store의 전체 상태
  const count = useSelector((state) => state.counter.value) // 0
  // Redux 상태 변경 명령 -> 무엇을 명령을 할 것인가? 사용자와 상호작용 결정됨 
  const dispatch = useDispatch();
  const [incrementAmount, setIncrementAmount] = useState(0);
//  const [count, setCount] = useState(0);
  return (
    <>
      <h2>리덕스 툴킷 실습</h2>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Redux Toolkit 카운터 예제</h1>
        <p>현재 카운트: {count}</p>
        <button onClick={() => dispatch(increment())}>증가</button>
        <button onClick={() => dispatch(decrement())}>감소</button>
        <br /><br />
        <input 
          type="number" 
          value={incrementAmount} 
          onChange={(event) => setIncrementAmount(Number(event.target.value))}
        />
        <button onClick={() => dispatch(incrementByAmount(incrementAmount))}>
          지정한 만큼 증가
        </button>
      </div>
    </>
  )
}

export default App
