import React from 'react'
import { useContext } from 'react';
import { DashboardContext } from '../context/context';
function Navbar() {
    const user = useContext(DashboardContext);
    console.log("Navbar rendered");
    
  return (
    <div>navbar
        <h1>Welcome, {user?.userName}</h1>
    </div>
  )
}

export default Navbar