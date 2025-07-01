import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogIn, LogOut, User as UserIcon, User, Shield } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AuthModal from "../../../../src/components/AuthModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

export const AuthStatus = () => {
  const { user, isLoading, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();
  
  const handleNavigate = (path: string) => {
    navigate(path);
  };

  // Show loading state
  if (isLoading) {
    return (
      <Button variant="ghost" size="sm" disabled className="h-9 w-9 rounded-full p-0">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></span>
      </Button>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <>
        <Button 
          variant="ghost" 
          className="font-medium text-sm hover:bg-gray-100 rounded-full"
          onClick={() => setShowAuthModal(true)}
        >
          <LogIn className="h-4 w-4 mr-2" /> Log in
        </Button>
        
        <AuthModal 
          isOpen={showAuthModal} 
          onClose={() => setShowAuthModal(false)} 
        />
      </>
    );
  }

  // Logged in
  const userInitial = user.email ? user.email[0].toUpperCase() : "U";
  const displayName = user.user_metadata?.full_name || user.email || "User";

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-9 w-9 rounded-full p-0">
            <Avatar>
              <AvatarImage src={user.user_metadata?.avatar_url || ""} />
              <AvatarFallback className="bg-propitious-primary text-white">
                {userInitial}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent align="end" className="w-56">
          <div className="px-4 py-2 border-b">
            <p className="text-sm font-medium">{displayName}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
          
          <DropdownMenuItem onClick={() => handleNavigate('/profile')} className="cursor-pointer">
            <UserIcon className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => handleNavigate('/dashboard')} className="cursor-pointer">
            <UserIcon className="mr-2 h-4 w-4" />
            Dashboard
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => navigate("/verification")} className="cursor-pointer">
            <Shield className="mr-2 h-4 w-4" />
            Verification
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default AuthStatus;
