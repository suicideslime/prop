import type {ReactNode} from 'react'
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllUsers, deleteUser as deleteUserService } from "@/services/userService/user";
import type { UsersContextPropsType } from "@/types/user";

const UsersContext = React.createContext<UsersContextPropsType | undefined>(undefined);

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();

  // Fetch all users
  const { data: allUsers, isLoading,error } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
    retry: false,
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => deleteUserService(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return (
    <UsersContext.Provider
      value={{
        allUsers,
        isLoading,
        deleteUserMutation,
        error // expose this so components can call deleteUserMutation.mutate(id)
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};

export default UsersContext;
