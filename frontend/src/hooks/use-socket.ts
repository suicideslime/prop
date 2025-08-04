"use client";
import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
const socket = io(
    process.env.NEXT_PUBLIC_SOCKETURL || "http://localhost:3002",
    {
        transports: ["websocket"],
        autoConnect: true,
    }
);

const useSocket = () => {
    console.log(process.env.NEXT_PUBLIC_SOCKETURL);
    const socketRef = useRef<Socket | null>(null);
    useEffect(() => {
        if (!socketRef.current) {
            socketRef.current = socket;
        }
        return () => {
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
            }
        };
    }, []);

    return socketRef.current;
};

export default useSocket;
