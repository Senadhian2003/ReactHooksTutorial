import React, { useContext } from 'react'
import { DashboardContext } from '../context/context'
function Sidebar() {
    const user = useContext(DashboardContext);
    console.log("Sidebar rendered");
  return (
    <div>sidebar
        <h1>User: {user?.userName}</h1>
    </div>
  )
}

export default Sidebar