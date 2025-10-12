"use client"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Building2, Wallet, CalendarCheck } from "lucide-react"
import { useNavigate } from 'react-router-dom';

export default function OverviewQuickActions() {
  const navigate = useNavigate()

  const actions = [
    {
      title: "View Users",
      description: "Manage registered users and their activity",
      icon: Users,
      path: "/users",
    },
    {
      title: "View Properties",
      description: "See all listed properties and their details",
      icon: Building2,
      path: "/properties",
    },
    {
      title: "View Payments",
      description: "Track and confirm all escrow or Paystack payments",
      icon: Wallet,
      path: "/payments",
    },
    {
      title: "View Bookings",
      description: "Manage all property bookings and statuses",
      icon: CalendarCheck,
      path: "/bookings",
    },
  ]

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Quick Actions</h2>
        <p className="text-muted-foreground">
          Manage your platform efficiently with one-click access to key areas.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((action, i) => (
          <Card
            key={i}
            className="group hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            onClick={() => navigate(action.path)}
          >
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <action.icon className="w-5 h-5" />
              </div>
              <CardTitle className="text-lg">{action.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{action.description}</CardDescription>
              <Button
                variant="link"
                className="mt-2 p-0 text-primary hover:underline"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate(action.path)
                }}
              >
                Go to {action.title.split(" ")[1]}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
