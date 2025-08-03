// app/layout.tsx
'use client';

import { useState, useEffect } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';

import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Navigation } from "../components/ui/navigation";
import { ToastProvider } from '@/components/ui/toast';
import { Socket } from 'socket.io-client';
import SocketContext from '@/contexts/SocketContext';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <ToastProvider>
            <SocketContext>
              <LayoutWithNavigation>
                {children}
              </LayoutWithNavigation>
            </SocketContext>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

function LayoutWithNavigation({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true); // prevent hydration mismatch
  }, []);

  if (!isMounted) return null;

  return (
    <>
      {user && <Navigation />}
      {children}
      <Footer />
    </>
  );
}

function Footer() {
  const sections = [
    { title: 'About', links: ['About Us', 'Careers', 'Press'] },
    { title: 'Support', links: ['Help Center', 'Safety', 'Contact Us'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
    { title: 'Social', links: ['Facebook', 'Twitter', 'Instagram'] },
  ];

  return (
    <footer className="bg-white border-t mt-3">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {sections.map((section) => (
            <FooterSection key={section.title} {...section} />
          ))}
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 text-center">
            © {new Date().getFullYear()} Propitious. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterSection({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">{title}</h3>
      <ul className="mt-4 space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-base text-gray-500 hover:text-gray-900">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
