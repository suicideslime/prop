import { Outlet } from 'react-router-dom'
import { Sidebar } from "@/components/sidebar/sidebar"
import { useSidebar } from '@/context/sideBarContext'

export default function Page() {
  const { isCollapsedDesktop } = useSidebar()

  return (
    <div className={`flex flex-col min-h-screen w-fit  transition-all ${isCollapsedDesktop ? "lg:ml-[70px]" : "lg:ml-[250px]"}`}>
      <Sidebar />
      
      <main className=" ml-4 px-0  overflow-auto bg-white">
        <Outlet />
      </main>
    </div>
  )
}