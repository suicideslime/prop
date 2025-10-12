import * as React from "react"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconHelp,
  IconInnerShadowTop,
  IconListDetails,
  IconMoneybagPlus,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import { useAuth } from "@/hooks/useAuth"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { User2Icon } from "lucide-react"


export const data = {
  user: {
    name: "Steel Maxima",
    email: "steelmaxima21.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Overview",
      url: "/",
      icon: IconDashboard,
    },
    {
      title: "users",
      url: "/users",
      icon: User2Icon,
    },
    {
      title: "All Properties",
      url: "/properties",
      icon: IconListDetails,
    },
    {
      title: "Bookings",
      url: "/bookings",
      icon: IconChartBar,
    },
    {
      title: "Payments",
      url: "/payments",
      icon: IconMoneybagPlus,
    },
    
  ],
 
}
 
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const {state,toggleSideBar} = useSidebar()
  const {user,isLoading} = useAuth()
  const username =user?.data?.data.full_name
  // console.log(user.data.data)
  const email=user?.data?.data.email
   const data = {
  user: {
    name:username|| "USER",
    email: email,
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Overview",
      url: "/",
      icon: IconDashboard,
    },
    {
      title: "users",
      url: "/users",
      icon: User2Icon,
    },
    {
      title: "All Properties",
      url: "/properties",
      icon: IconListDetails,
    },
    {
      title: "Bookings",
      url: "/bookings",
      icon: IconChartBar,
    },
    {
      title: "Payments",
      url: "/payments",
      icon: IconMoneybagPlus,
    },
    
  ],
 
}

  const isCollapsed = state === 'collapsed'
  
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Propitious Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavDocuments items={data.documents} /> */}
        {/* <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
export default data
