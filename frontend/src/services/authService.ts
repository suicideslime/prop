import axios from "axios";
import { api } from "./api";
import { User } from "../types/auth";

export const authService = {
    async login(
        email: string,
        password: string
    ): Promise<{ user: User; token: string }> {
        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            if (response.data.data.token) {
                localStorage.setItem("token", response.data.data.token);
                api.defaults.headers.common[
                    "Authorization"
                ] = `Bearer ${response.data.token}`;
            }

            // Transform backend response to match frontend User type
            const user: User = {
                id: response.data.data.user.id,
                name: response.data.data.user.full_name,
                email: response.data.data.user.email,
                role: response.data.data.user.role,
                createdAt: new Date().toISOString(), // Backend doesn't return these, using defaults
                updatedAt: new Date().toISOString(),
            };

            return {
                user,
                token: response.data.token,
            };
        } catch (error: any) {
            console.error(
                "Login error (frontend):",
                error?.response?.data || error
            );
            throw error;
        }
    },
    async signInWithGoogle({ email, name, picture, uid }) {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_ENDPOINT}/auth/google-login`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, name, picture, uid }),
            }
        );

        if (!response.ok) throw new Error("Google login failed");
        const data = await response.json();
        console.log(data);
        if (data) {
            localStorage.setItem("token", data.data.token);
        }
        const user: User = {
            id: data.data?.user?.id,
            name: data?.data.user.full_name || data?.data.user.name,
            email: data?.data.user.email,
            role: data?.data.user.role,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        console.log(user);
        return { user, token: data.data.token };
    },
    async signup(credentials: {
        name: string;
        email: string;
        password: string;
        role: string;
    }): Promise<{ user: User; token: string }> {
        try {
            const response = await api.post("/auth/register", {
                full_name: credentials.name,
                email: credentials.email,
                password: credentials.password,
                role: credentials.role,
            });

            console.log("Signup response:", response.data);

            if (response.data.data.token) {
                localStorage.setItem("token", response.data.data.token);
                api.defaults.headers.common[
                    "Authorization"
                ] = `Bearer ${response.data.token}`;
            }

            // Transform backend response to match frontend User type
            const user: User = {
                id: response.data.data.user.id,
                name:
                    response.data.data.user.full_name ||
                    response.data.user.name,
                email: response.data.data.user.email,
                role: response.data.data.user.role,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            return {
                user,
                token: response.data.token,
            };
        } catch (error: any) {
            console.error("Register error:", error?.response?.data || error);
            throw error;
        }
    },

    async logout(): Promise<void> {
        localStorage.removeItem("token");
        localStorage.removeItem("profile-picture");
        delete api.defaults.headers.common["Authorization"];
    },

    async getCurrentUser(): Promise<User | null> {
        try {
            const token = localStorage.getItem("token");
            if (!token) return null;
            const response = await api.get("/auth/me");

            // Transform backend response to match frontend User type
            const user: User = {
                id: response.data.data?.id || response.data.id,
                name:
                    response.data.data?.full_name ||
                    response.data.full_name ||
                    response.data.name,
                email: response.data.data?.email || response.data.email,
                role: response.data.data?.role || response.data.role,
                phone:
                    response.data.data?.phone_number ||
                    response.data.phone_number,
                createdAt:
                    response.data.data?.created_at ||
                    response.data.created_at ||
                    new Date().toISOString(),
                updatedAt:
                    response.data.data?.updated_at ||
                    response.data.updated_at ||
                    new Date().toISOString(),
            };

            return user;
        } catch (error) {
            console.error("Get current user error:", error);
            return null;
        }
    },

    async updateProfile(data: {
        name?: string;
        avatar?: string;
    }): Promise<User> {
        const response = await api.patch("/auth/profile", data);

        // Transform backend response to match frontend User type
        const user: User = {
            id: response.data.id,
            name: response.data.full_name || response.data.name,
            email: response.data.email,
            role: response.data.role,
            phone: response.data.phone_number,
            createdAt: response.data.created_at || new Date().toISOString(),
            updatedAt: response.data.updated_at || new Date().toISOString(),
        };

        return user;
    },

    async changePassword(
        currentPassword: string,
        newPassword: string
    ): Promise<void> {
        await api.post("/auth/change-password", {
            currentPassword,
            newPassword,
        });
    },

    async verifyEmail(token: string): Promise<void> {
        await api.post("/auth/verify-email", { token });
    },

    async resendVerificationEmail(): Promise<void> {
        await api.post("/auth/resend-verification");
    },

    async forgotPassword(email: string): Promise<void> {
        await api.post("/auth/forgot-password", { email });
    },

    async resetPassword(token: string, password: string): Promise<void> {
        await api.post("/auth/reset-password", { token, password });
    },

    async socialLogin(
        provider: "google" | "facebook",
        token: string
    ): Promise<User> {
        const response = await api.post(`/auth/${provider}`, { token });
        localStorage.setItem("token", response.data.token);
        api.defaults.headers.common[
            "Authorization"
        ] = `Bearer ${response.data.token}`;

        // Transform backend response to match frontend User type
        const user: User = {
            id: response.data.user.id,
            name: response.data.user.full_name || response.data.user.name,
            email: response.data.user.email,
            role: response.data.user.role,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        return user;
    },

    setAuthToken(token: string | null) {
        if (token) {
            api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        } else {
            delete api.defaults.headers.common["Authorization"];
        }
    },
};
