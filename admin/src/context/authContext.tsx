import React from "react";
import type { ReactNode } from "react";
import 
{
  // useQueryClient
   useQuery } from "@tanstack/react-query";
import { isAdmin } from "@/services/authService/auth";
import type { AuthContextProps } from "@/types/auth";


const AuthContext = React.createContext<AuthContextProps | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: () => isAdmin(), // must return Promise<User | null>
    retry: false,
  });

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext