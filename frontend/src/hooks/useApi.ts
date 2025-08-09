import { useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface ApiOptions extends RequestInit {
    requiresAuth?: boolean;
}

export const useApi = () => {
    const { tokens, logout } = useAuth();

    const api = useCallback(
        async <T>(endpoint: string, options: ApiOptions = {}): Promise<T> => {
            const { requiresAuth = true, headers = {}, ...rest } = options;

            const requestHeaders: HeadersInit = {
                "Content-Type": "application/json",
                ...headers,
            };

            if (requiresAuth && tokens?.accessToken) {
                requestHeaders.Authorization = `Bearer ${tokens.accessToken}`;
            }

            try {
                const response = await fetch(endpoint, {
                    ...rest,
                    headers: requestHeaders,
                });

                // Handle token expiration
                if (response.status === 401) {
                    try {
                        // Try to refresh the token
                        const refreshResponse = await fetch(
                            "/api/auth/refresh-token",
                            {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                    refreshToken: tokens?.refreshToken,
                                }),
                            }
                        );

                        if (!refreshResponse.ok) {
                            throw new Error("Failed to refresh token");
                        }

                        const data = await refreshResponse.json();
                        const newTokens = {
                            accessToken: data.accessToken,
                            refreshToken: tokens?.refreshToken || "",
                        };

                        // Retry the original request with the new token
                        const retryResponse = await fetch(endpoint, {
                            ...rest,
                            headers: {
                                ...requestHeaders,
                                Authorization: `Bearer ${newTokens.accessToken}`,
                            },
                        });

                        if (!retryResponse.ok) {
                            throw new Error(
                                "Request failed after token refresh"
                            );
                        }

                        return retryResponse.json();
                    } catch (error) {
                        // If refresh fails, log out the user
                        logout();
                        throw new Error(
                            "Session expired. Please log in again."
                        );
                    }
                }

                if (!response.ok) {
                    const error = await response.json().catch(() => ({}));
                    throw new Error(error.message || "An error occurred");
                }

                return response.json();
            } catch (error) {
                if (error instanceof Error) {
                    throw error;
                }
                throw new Error("An unexpected error occurred");
            }
        },
        [tokens, logout]
    );

    return api;
};
