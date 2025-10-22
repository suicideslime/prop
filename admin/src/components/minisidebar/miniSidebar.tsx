"use client";
import { LogOut, User, Settings } from "lucide-react";

export const MiniProfile = () => {
  const handleSignOut = async () => {
     localStorage.removeItem("token ")
    // Sign out logic here
       window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`
    console.log("Signing out...");
  };

  return (
    <div className="w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden animate-fadeIn">
      <ul className="py-2">
        {/* <li>
          <button className="flex items-center w-full px-4 py-2 hover:bg-gray-50 text-gray-700">
            <User className="w-4 h-4 mr-2" />
            View Profile
          </button>
        </li> */}
        {/* <li>
          <button className="flex items-center w-full px-4 py-2 hover:bg-gray-50 text-gray-700">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </button>
        </li> */}
        <li>
          <button
            onClick={handleSignOut}
            className="flex items-center w-full px-4 py-2 hover:bg-gray-50 text-red-600"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </li>
      </ul>
    </div>
  );
};
