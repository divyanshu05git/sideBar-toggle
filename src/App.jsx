import { useState } from 'react'
import './App.css'

function App() {

  const [sidebarOpen,setSidebarOpen]=useState(true);

  return (
    <div className="min-h-screen flex">
        <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
        <MainContent/>
    </div>
  )
}

function SideBar(sidebarOpen,setSidebarOpen){
  return <div className="w-96 h-screen bg-red-100"></div>
}

function MainContent(){
  return <div className="w-full">
    <div className="h-44 bg-black "></div>

    <div className='grid grid-cols-10 gap-8 p-8'>
      <div className="h-72 rounded-2xl shadow-lg bg-red-200 col-span-2 -translate-y-24">

      </div>
      <div className="h-96 rounded-2xl shadow-lg bg-green-200 col-span-5">

      </div>
      <div className="h-96 rounded-2xl shadow-lg bg-yellow-200 col-span-3">

      </div>
    </div>

  </div>
}

export default App
