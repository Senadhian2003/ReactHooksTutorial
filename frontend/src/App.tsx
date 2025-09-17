import { useReducer, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  interface State{
    count: number;
    error : string | null;
  }

  interface Action{
    type: 'increment' | 'decrement';
  }


  function reducer(state : State, action : Action) : State {


    
    switch(action.type){
      case 'increment':{
        const newValue = state.count + 1;
        const hasError = newValue > 5;
        return {...state, count: hasError? state.count : newValue, error: hasError? "Max reached" : null};}
      case 'decrement':{
        const newValue = state.count - 1;
        const hasError = newValue < 0;
        return {...state, count: hasError? state.count : newValue, error: hasError? "Min reached" : null};}
      default:
        return state;
    }

  }

  const [state, dispatch] = useReducer(reducer, {count: 0, error: null});
  return (
    <>
      <div>
        Count : {state.count}
        <br />
        <button onClick={()=>dispatch({type : "increment"})}>
          Increment
        </button>
        <br />
        <button onClick={()=>dispatch({type : "decrement"})}>
          Decrement
        </button>
        <br />
      {state.error? <span style={{color : "red"}}>{state.error}</span> : null}

      </div>
    </>
  )
}

export default App
