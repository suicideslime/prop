
import React from "react"
import type {ReactNode} from "react"
import { useQuery } from "@tanstack/react-query"
import { getAllUsers } from "@/services/userService/user"
import type { UsersContextPropsType } from "@/types/user"



 const UsersContext = React.createContext<UsersContextPropsType|undefined>(undefined)
export const UsersProvider = ({children}:{children:ReactNode}) => {
    const {data:allUsers,isLoading} = useQuery({
        queryKey:["users"],
        queryFn:async ()=> getAllUsers(),
        retry:false
    })
    
    return <UsersContext.Provider value={{
        allUsers,isLoading
    }}>
        {children}
    </UsersContext.Provider>     

}
export default UsersContext