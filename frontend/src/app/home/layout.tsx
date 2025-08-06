import React from 'react'
import { Navigation } from "@/components/ui/navigation";
import { Footer } from '../layout';

const Layout = ({ children }) => {
      return (
            <div>
                  <Navigation />
                  {children}
                  <Footer />
            </div>
      )
}

export default Layout