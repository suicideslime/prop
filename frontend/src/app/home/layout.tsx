import React from 'react';
import { Navigation } from "@/components/ui/navigation";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navigation />
      {children}
    </div>
  );
};

export default Layout;
