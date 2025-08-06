import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_ENDPOINT || "http://localhost:3002";

export const api = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

console.log("API Base URL:", baseURL);

// Add a request interceptor
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If the error is 401 and we haven't tried to refresh the token yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Try to refresh the token
                const response = await api.post("/auth/refresh-token");
                const { token } = response.data;

                // Save the new token
                localStorage.setItem("token", token);

                // Update the original request with the new token
                originalRequest.headers.Authorization = `Bearer ${token}`;

                // Retry the original request
                return api(originalRequest);
            } catch (refreshError) {
                // If refresh token fails, redirect to login
                localStorage.removeItem("token");
                window.location.href = "/login";
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);
