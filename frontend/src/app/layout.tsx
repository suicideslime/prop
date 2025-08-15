import './globals.css';
import 'react-loading-skeleton/dist/skeleton.css'
import { Inter } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { ToastProvider } from '@/components/ui/toast';
import SocketContext from '@/contexts/SocketContext';
import Providers from '@/app/providers/queryProvider';

const inter = Inter({ subsets: ['latin'] });
// exconst metadata ={
//   title:"Propitious Home Finder Naija",
//   description:"Find properties easily without the need for an agent.",
//   openGraph: {
//     title: "Propitious Home Finder Naija",
//     description: "Find properties easily without the need for an agent.",
//     url: "https://propitioushouseagent.com/", 
//     siteName: "Propitious Home Finder Naija",
//     images: [
//       {
//         url: "https://propitioushouseagent.com/og-image.jpg", // <-- your image URL
//         width: 1200,
//         height: 630,
//         alt: "Propitious Home Finder Naija",
//       },
//     ],
//     locale: "en_NG",
//     type: "website",
//   },

// }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body cz-shortcut-listen="true">
        <AuthProvider>
          <ToastProvider>
            <SocketContext>
              <Providers>
              <main className='relative'>
                {children}
              </main>
              </Providers>
             
            </SocketContext>
          </ToastProvider>
          <ToastContainer className={"z-[99999999999]"} position='bottom-right' />
        </AuthProvider>
      </body>
    </html>
  );
}



export function Footer() {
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
