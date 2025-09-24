import React, { useState } from 'react'
import {useSelector, useDispatch} from 'react-redux'
import { decrement, increment, incrementByAmount, incrementAsync } from '../state/counterSlice'
import type { AppDispatch, RootState } from '../state/store'

function Counter() {
  
  const count = useSelector((state:RootState) => state.counter.value)
  const dispatch = useDispatch<AppDispatch>()
  const [incrementValue, setIncrementValue] = useState(0)
  return (
    <div>Counter

    <p>Value : {count}</p>

    <button style={{
      padding: '10px',
      margin : '5px',
    }} onClick={()=> dispatch(increment())}>Increment</button>
    <button style={{
      padding: '10px',
      margin : '5px',
    }} onClick={()=> dispatch(decrement())}>Decrement</button>
    <input type="number" value={incrementValue} onChange={(e)=> setIncrementValue(Number(e.target.value))} />
    <button onClick={()=>{
      dispatch(incrementByAmount(incrementValue))
    }}>
      Increment By amount
    </button>

    <button onClick={()=>{
      dispatch(incrementAsync(incrementValue))
    }}>
      Increment By amount Async
    </button>
    </div>
    
  )
}

export default Counter