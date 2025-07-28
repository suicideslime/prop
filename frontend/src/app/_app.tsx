// frontend/src/pages/_app.tsx
import type { AppProps } from 'next/app';
import { AuthProvider } from '@/hooks/useAuth'; // or '@/contexts/AuthContext' if that's where you move it
import '@/styles/globals.css';



export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}
