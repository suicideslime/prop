"use client"

import { Users, Building2, Wallet, CalendarCheck, ArrowRight } from "lucide-react"
import { useNavigate } from 'react-router-dom'

export default function OverviewQuickActions() {
  const navigate = useNavigate()

  const actions = [
    {
      title: "View Users",
      description: "Manage registered users and their activity",
      icon: Users,
      path: "/users",
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
      hoverShadow: "hover:shadow-blue-200"
    },
    {
      title: "View Properties",
      description: "See all listed properties and their details",
      icon: Building2,
      path: "/properties",
      gradient: "from-emerald-500 to-emerald-600",
      bgGradient: "from-emerald-50 to-emerald-100",
      borderColor: "border-emerald-200",
      iconColor: "text-emerald-600",
      hoverShadow: "hover:shadow-emerald-200"
    },
    {
      title: "View Payments",
      description: "Track and confirm all escrow or Paystack payments",
      icon: Wallet,
      path: "/payments",
      gradient: "from-amber-500 to-amber-600",
      bgGradient: "from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      iconColor: "text-amber-600",
      hoverShadow: "hover:shadow-amber-200"
    },
    {
      title: "View Bookings",
      description: "Manage all property bookings and statuses",
      icon: CalendarCheck,
      path: "/bookings",
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      iconColor: "text-purple-600",
      hoverShadow: "hover:shadow-purple-200"
    },
  ]

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-gray-900">Quick Actions</h2>
        <p className="text-gray-600 text-lg">
          Manage your platform efficiently with one-click access to key areas.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((action, i) => {
          const Icon = action.icon

          return (
            <div
              key={i}
              onClick={() => navigate(action.path)}
              className="group relative bg-white rounded-2xl border-2 border-gray-100 p-6 cursor-pointer overflow-hidden transition-all duration-300 hover:border-gray-300 hover:shadow-xl"
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${action.gradient}`} />

              <div className="relative z-10">
                {/* Icon and Title */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${action.gradient} shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {action.description}
                </p>

                {/* CTA Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(action.path)
                  }}
                  className={`w-full py-3 px-4 rounded-lg bg-gradient-to-r ${action.gradient} text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-${action.gradient.split('-')[1]}-300`}
                >
                  Access Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Subtle bottom gradient indicator */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${action.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
          )
        })}
      </div>
    </section>
  )
}