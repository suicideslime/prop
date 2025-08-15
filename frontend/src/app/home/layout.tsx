import React from 'react';
import { Navigation } from "@/components/ui/navigation";
import { Footer } from '../layout';

export const metadata = {
      title: 'Your Site Name',
      icons: {
        icon: [
          { url: '/favicon.ico', type: 'image/x-icon' }
        ],
        apple: '/apple-touch-icon.png'
      },
 
    };
    

const Layout = ({ children }) => {
  return (
    <div>
      <Navigation />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
