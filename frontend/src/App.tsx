import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './components/Dashboard'
import { DashboardContext, type User } from './context/context'
function App() {
  const [user, setUser] = useState<User| undefined>({userName : "John Doe"});

  return (
    <>
    <DashboardContext.Provider value={user}>
      <Dashboard />
      <button onClick={()=>setUser({userName : "spidery"})}>
        Change USer
      </button>
    </DashboardContext.Provider>
    </>
  )
}

export default App
