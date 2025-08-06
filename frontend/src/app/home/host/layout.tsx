import { AuthProvider } from '@/contexts/AuthContext'
import React from 'react'

const layout = ({children}: {children: React.ReactNode}) => {
  return (

    <AuthProvider>{children}</AuthProvider>
  )
}

export default layout