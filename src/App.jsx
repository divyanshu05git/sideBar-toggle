import { useState,useEffect } from 'react'
import './App.css'
import {SidebarToggle} from './icons/SidebarToggle'
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addListener(listener);
    return () => media.removeListener(listener);
  }, [matches, query]);

  return matches;
};

function App() {

  const [sidebarOpen,setSidebarOpen]=useState(true);

  //study more about this later
  const isDesktop = useMediaQuery("(min-width: 768px)");
  
  useEffect(() => {
    if (isDesktop == false) {
      setSidebarOpen(false)
    } else {
      setSidebarOpen(true)
    }
  }, [isDesktop])



  return (
    <div className="min-h-screen flex">
        <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
        <MainContent/>
    </div>
  )
}



function SideBar({sidebarOpen,setSidebarOpen}){

  if(sidebarOpen){
  return <div className="w-96 h-screen bg-red-100">
    <div>
      <div className='cursor-pointer hover:bg-slate-200' onClick={()=>{
        setSidebarOpen(!sidebarOpen)
      }}>
        <SidebarToggle/>
      </div>
    </div>
  </div>
  }
  else{
    return <div className='fixed top-0 left-0'>
      <div className='cursor-pointer hover:bg-slate-200' onClick={()=>{
        setSidebarOpen(!sidebarOpen)
      }}>
        <SidebarToggle/>
      </div>
    </div>
  }
}

function MainContent(){
  return <div className="w-full">
    <div className="h-44 bg-black hidden md:block"></div>

    <div className='grid grid-cols-10 gap-8 p-8'>
      <div className="h-72 rounded-2xl shadow-lg bg-red-200 md:col-span-2 col-span-10 -translate-y-24 hidden md:block">

      </div>
      <div className="h-96 rounded-2xl shadow-lg bg-green-200 md:col-span-5 col-span-10">

      </div>
      <div className="h-96 rounded-2xl shadow-lg bg-yellow-200 md:col-span-3 col-span-10">

      </div>
    </div>

  </div>
}

export default App
