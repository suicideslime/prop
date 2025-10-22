import { Outlet } from 'react-router-dom'
import { Sidebar } from "@/components/sidebar/sidebar"
import { useSidebar } from '@/context/sideBarContext'

export default function Page() {
  const { isCollapsedDesktop } = useSidebar()

  return (
    <div className={`flex flex-col min-h-screen w-fit overflow-hidden  transition-all ${isCollapsedDesktop ? "l w-full overflow-x-hidden lg:ml-[70px]" : "lg:ml-[250px] overflow-x-hidden"}`}>
      <Sidebar />
      
      <main className=" ml-4 px-0  overflow-x-hidden bg-white">
        <Outlet />
      </main>
    </div>
  )
}