import { AppSidebar } from "@/components/app-sidebar"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {Outlet } from "react-router-dom"
import data from "./data.json"

export default function Page() {
  return (
    <div className="w-full max-w-[100dvw] overflow-hidden">
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 70)",
          "--header-height": "calc(var(--spacing) * 10)",
        } as React.CSSProperties
      }
      >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <div className= "p-12 w-full">
          <SiteHeader />
          <Outlet/>
        </div>
      </SidebarInset>
    </SidebarProvider>
      </div>
  )
}
