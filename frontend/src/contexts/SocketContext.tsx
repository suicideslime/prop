"use client"
import useSocket from '@/hooks/use-socket'
import { useAuth } from '@/hooks/useAuth'
import React, { createContext, PropsWithChildren, useEffect } from 'react'
import { Socket as SocketType } from 'socket.io-client'
const Socket = createContext<{ socket: SocketType | undefined }>({ socket: undefined })
const SocketContext = ({ children }: PropsWithChildren<{}>) => {
      const socket = useSocket();
      const { user } = useAuth()

      useEffect(() => {
            if (!user?.id) return
            socket?.emit("me", user.id)
      }, [socket, user?.id])

      return (
            <Socket.Provider value={{ socket }}>
                  {children}
            </Socket.Provider>
      )
}

export default SocketContext;


export const useSocketContext = () => {
      const context = React.useContext(Socket);
      if (!context) {
            throw new Error("useSocketContext must be used within a SocketContext");
      }
      return context;
}