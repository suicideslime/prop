// SidebarContext.tsx
"use client"
import { createContext, useState, useEffect, useRef, useContext } from "react";
import type { ReactNode } from "react";

type SidebarContextType = {
  isOpenMobile: boolean;
  toggleMobile: () => void;
  isCollapsedDesktop: boolean;
  toggleDesktop: () => void;
  sortMenu: PageType;
  handleSidebarButton: (page: PageType) => void;
  handleClickOutside: () => void;
  handleNewProducts: () => void;
  sidebarRef: React.RefObject<HTMLDivElement | null>;
  newProducts: boolean;
};

type PageType = "Home" | "Tutorials" | "Settings" | "Messages" | "Notifications" | "Upload Video";

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used inside SidebarProvider");
  return context;
};

export const SidebarProvider = ({ children }: { children: ReactNode }) => {
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [isCollapsedDesktop, setIsCollapsedDesktop] = useState(false);
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const [newProducts, setNewProducts] = useState(false);
  const [sortMenu, setSortMenu] = useState<PageType>("Home");

  // Call useLocation here - it will work now

  const handleNewProducts = () => {
    setNewProducts(!newProducts);
  };

  const handleSidebarButton = (page: PageType) => {
    setSortMenu(page);
    setIsOpenMobile(false);
  };

  const handleClickOutside = () => {
    setIsOpenMobile(false);
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;

      if (mobile) {
        setIsCollapsedDesktop(false);
      } else {
        setIsOpenMobile(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMobile = () => setIsOpenMobile((prev) => !prev);
  const toggleDesktop = () => setIsCollapsedDesktop((prev) => !prev);

  return (
    <SidebarContext.Provider
      value={{
        isOpenMobile,
        sidebarRef,
        sortMenu,
        handleNewProducts,
        newProducts,
        handleClickOutside,
        handleSidebarButton,
        toggleMobile,
        isCollapsedDesktop,
        toggleDesktop,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

export default SidebarContext;