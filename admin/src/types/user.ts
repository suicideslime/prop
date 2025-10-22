export interface User {
    id: string;
    full_name?: string;
    email: string;
    role: "USER" | "ADMIN";
    phone?: string;
    bio?: string;
    createdAt: string;
    updatedAt: string;
    name: string;
}
export interface UsersContextPropsType{
    allUsers:any,
    isLoading:boolean,
     deleteUserMutation:any
     error:any
}