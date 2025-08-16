import './globals.css';
import 'react-loading-skeleton/dist/skeleton.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import ClientLayout from './ClientLayout';

// Initialize font at module scope
const inter = Inter({ subsets: ['latin'] });


export const metadata: Metadata = {
  title: "Propitious Home Finder Naija",
  description: "Find properties easily without the need for an agent.",
  openGraph: {
    title: "Propitious Home Finder Naija",
    description: "Find properties easily without the need for an agent.",
    url: "https://propitioushouseagent.com/",
    siteName: "Propitious Home Finder Naija",
    images: [
      {
        url: "https://propitioushouseagent.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Propitious Home Finder Naija",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      <body className={inter.className} cz-shortcut-listen="true">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
