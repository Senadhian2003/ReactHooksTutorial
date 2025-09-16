import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

function Dashboard() {
    console.log("Dashboard rendered");
  return (
    <div>
        <Navbar />
        <Sidebar/>
    </div>
  )
}

export default Dashboard