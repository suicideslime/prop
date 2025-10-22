"use client";

import { useSidebar } from "@/context/sideBarContext";
import {
  Home,
  BookOpen,
  Settings,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { MiniProfile } from "../minisidebar/miniSidebar";
import { useState, useRef, useEffect } from "react";

export const Sidebar = () => {
  const [isMiniProfile, setIsMiniProfile] = useState<boolean>(false);
  const miniProfileRef = useRef<HTMLDivElement>(null); // 👈 reference for outside click

  const {
    isCollapsedDesktop,
    isOpenMobile,
    toggleDesktop,
    toggleMobile,
    handleSidebarButton,
  } = useSidebar();

  const isSidebarOpen = isOpenMobile || !isCollapsedDesktop;
  const { pathname } = useLocation();

  const navItems = [
    { id: "Overview", label: "Overview", icon: Home, path: "" },
    { id: "Users", label: "Users", icon: BookOpen, path: "/users" },
    { id: "Properties", label: "Properties", icon: BookOpen, path: "/properties" },
    { id: "Bookings", label: "Bookings", icon: MessageCircle, path: "/bookings" },
    { id: "Payments", label: "Payment", icon: Settings, path: "/payments" },
  ];

  const handleMiniProfile = () => {
    setIsMiniProfile((prev) => !prev);
  };

  // 👇 Close MiniProfile when clicking outside it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        miniProfileRef.current &&
        !miniProfileRef.current.contains(event.target as Node)
      ) {
        setIsMiniProfile(false);
      }
    };

    if (isMiniProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMiniProfile]);

  return (
    <div
      className={`${
        isSidebarOpen ? "w-64" : "w-20"
      } bg-white shadow transition-all duration-300 lg:flex flex-col fixed h-screen hidden top-0 left-0 z-50 mr-50`}
    >
      {/* Header Section */}
      <div className="p-6 flex items-center justify-between border-b border-gray-100">
        {isSidebarOpen && (
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
            Propitious Inc
          </div>
        )}
        <button
          onClick={toggleDesktop}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item?.icon;
          const isActive = pathname.startsWith(`/${item?.id.toLowerCase()}`);

          return (
            <Link to={String(item?.path)} key={item?.id}>
              <button
                onClick={() => handleSidebarButton(item?.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-blue-500/30"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={20} />
                {isSidebarOpen && <span className="font-medium">{item?.label}</span>}
                {isActive && (
                  <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                )}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* 👇 MiniProfile Section */}
      <div className="relative" ref={miniProfileRef}>
        {isMiniProfile && (
          <div className="absolute bottom-20 left-30 z-50">
            <MiniProfile />
          </div>
        )}

        <div
          className="p-4 border-t border-gray-100 cursor-pointer"
          onClick={handleMiniProfile}
        >
          <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>

            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm truncate">
                  John Doe
                </div>
                <div className="text-xs text-gray-500">Instructor</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
