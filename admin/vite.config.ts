import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    optimizeDeps: {
        include: [
            "react",
            "react-dom",
            "zod",
            "lucide-react",
            "class-variance-authority",
            "@radix-ui/react-slot",
            "@dnd-kit/core",
            "@dnd-kit/sortable",
            "@dnd-kit/modifiers",
            "@dnd-kit/utilities",
            "@tanstack/react-table",
            "recharts",
            "sonner",
        ],
    },
    preview: {
        allowedHosts: [
            "propitious-home-finder-naija-2.onrender.com",
            "admin.propitioushouseagent.com",
        ],
    },
});
