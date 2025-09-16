import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { items } from './data/items'

function App() {
  const [count, setCount] = useState(0)

  const selectedItem = useMemo(()=>{
    return items.find(item => item.isSelected)
  }, [items])


  return (
    <>
      <div>
      Count : {count}
      <br />
      Selected item : {selectedItem?.id}
      <br />
      <button onClick={()=> setCount(count+1)}>
        Increment
      </button>
      </div>
    
    </>
  )
}

export default App
