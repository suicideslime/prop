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

export interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
    
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupCredentials extends LoginCredentials {
    name: string;
    role: "user" | "host";
}

export interface AuthResponse {
    user: User;
    token: string;
}
