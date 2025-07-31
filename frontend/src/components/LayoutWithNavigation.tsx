"use client";
import { useEffect, useState } from "react";
import { Navigation } from "./ui/navigation";
import { useAuth } from "@/hooks/useAuth";

function FooterSection({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
        {title}
      </h3>
      <ul className="mt-4 space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-base text-gray-500 hover:text-gray-900"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default function LayoutWithNavigation({ children }: { children: React.ReactNode }) {
      const { user } = useAuth();
      const [isMounted, setIsMounted] = useState(false);

      useEffect(() => {
            // Prevent hydration mismatch
            setIsMounted(true);
      }, []);

      if (!isMounted) return null;

      return (
            <>
                  {user && <Navigation />}
                  {children}
                  <footer className="bg-white border-t">
                        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                    <FooterSection
                                          title="About"
                                          links={['About Us', 'Careers', 'Press']}
                                    />
                                    <FooterSection
                                          title="Support"
                                          links={['Help Center', 'Safety', 'Contact Us']}
                                    />
                                    <FooterSection
                                          title="Legal"
                                          links={['Privacy Policy', 'Terms of Service', 'Cookie Policy']}
                                    />
                                    <FooterSection
                                          title="Social"
                                          links={['Facebook', 'Twitter', 'Instagram']}
                                    />
                              </div>
                              <div className="mt-8 border-t border-gray-200 pt-8">
                                    <p className="text-base text-gray-400 text-center">
                                          © 2024 Propitious. All rights reserved.
                                    </p>
                              </div>
                        </div>
                  </footer>
            </>
      );
}
