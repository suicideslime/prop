"use client"
import useSocket from '@/hooks/use-socket'
import { useAuth } from '@/hooks/useAuth'
import React, { createContext, PropsWithChildren, useEffect } from 'react'
const Socket = createContext({})
const SocketContext = ({ children }: PropsWithChildren<{}>) => {
      const socket = useSocket();
      const { user } = useAuth()
      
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