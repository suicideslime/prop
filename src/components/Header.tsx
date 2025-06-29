
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Home,
  PlusSquare,
  Search,
  User,
  LogOut,
  LogIn,
  Bell,
  MessageSquare,
  Shield
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import ProfileDropdown from "./ProfileDropdown";
import NotificationBell from "./notifications/NotificationBell";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";

const Header = () => {
  const { user, signOut, userRoles } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAdmin = userRoles?.includes('admin') || false;

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/", icon: <Home className="h-4 w-4 mr-2" /> },
    { name: "Properties", path: "/properties", icon: <Search className="h-4 w-4 mr-2" /> },
    ...(user
      ? [
          {
            name: "Messages",
            path: "/messages",
            icon: <MessageSquare className="h-4 w-4 mr-2" />,
          },
          {
            name: "List Property",
            path: "/list-property",
            icon: <PlusSquare className="h-4 w-4 mr-2" />,
          },
          ...(isAdmin
            ? [
                {
                  name: "Admin",
                  path: "/admin",
                  icon: <Shield className="h-4 w-4 mr-2" />,
                },
              ]
            : []),
        ]
      : [])
  ];

  const renderNavItems = () => {
    return navItems.map((item) => (
      <Link
        key={item.path}
        to={item.path}
        className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100"
        onClick={() => setIsMenuOpen(false)}
      >
        {item.icon}
        {item.name}
      </Link>
    ));
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          {/* Mobile menu button */}
          {isMobile && (
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="mr-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[250px] sm:w-[300px]">
                <nav className="flex flex-col gap-3 mt-8">{renderNavItems()}</nav>
              </SheetContent>
            </Sheet>
          )}

          {/* Logo and name */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-propitious-primary mr-1">
              Propitious
            </span>
            <span className="hidden sm:inline text-lg font-medium">Home Finder</span>
          </Link>

          {/* Desktop navigation */}
          {!isMobile && (
            <nav className="ml-8 hidden md:flex items-center space-x-2">
              {renderNavItems()}
            </nav>
          )}
        </div>

        {/* Right section with auth controls */}
        <div className="flex items-center space-x-2">
          {user ? (
            <>
              <NotificationBell />
              <ProfileDropdown />
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/login")}
            >
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
