//sm,md,lg,xl,2xl

export function SidebarClass1(){
    return <div className="flex">

        {/* display - block means it appears */}
        <div className="transition-all duration-150 w-0 md:w-96  bg-red-200 h-screen "> 
            SideBar
        </div>

        <div className="bg-green-400 w-full h-screen" >
            Content
        </div>
    </div>
}