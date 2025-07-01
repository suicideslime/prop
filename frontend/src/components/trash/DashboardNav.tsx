
import { Link, useLocation } from "react-router-dom";
import { Home, Heart, User, LayoutGrid, Calendar, PieChart, BarChart } from "lucide-react";
import { useSubscription } from "@/contexts/SubscriptionContext";

export default function DashboardNav() {
  const { pathname } = useLocation();
  const { subscription } = useSubscription();
  
  // Base navigation links
  const baseNavLinks = [
    { to: "/dashboard", label: "Dashboard", icon: <LayoutGrid className="h-5 w-5" /> },
    { to: "/my-properties", label: "My Properties", icon: <Home className="h-5 w-5" /> },
    { to: "/host-dashboard", label: "Host Dashboard", icon: <PieChart className="h-5 w-5" /> },
    { to: "/saved", label: "Saved", icon: <Heart className="h-5 w-5" /> },
    { to: "/bookings", label: "Bookings", icon: <Calendar className="h-5 w-5" /> },
    { to: "/profile", label: "Profile", icon: <User className="h-5 w-5" /> },
  ];
  
  // Add analytics link for premium/enterprise users
  const navLinks = subscription.features.analytics 
    ? [...baseNavLinks.slice(0, 3), {
        to: "/analytics", 
        label: "Analytics", 
        icon: <BarChart className="h-5 w-5" />
      }, ...baseNavLinks.slice(3)]
    : baseNavLinks;

  return (
    <nav className="bg-white shadow-sm border-b md:border-r md:w-64 flex md:flex-col items-center md:items-stretch py-2 md:py-8">
      <ul className="flex flex-row md:flex-col w-full justify-between md:gap-2">
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={`flex items-center px-4 py-2 rounded-full md:rounded-lg hover:bg-gray-50 transition
                ${pathname.startsWith(link.to) ? "bg-propitious-primary/10 text-propitious-primary font-semibold" : "text-gray-700"}
              `}
              aria-current={pathname.startsWith(link.to) ? "page" : undefined}
            >
              <span className="mr-3">{link.icon}</span>
              <span className="hidden md:inline">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
