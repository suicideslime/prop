import { ToastContainer } from 'react-toastify';
import { AuthProvider } from '@/hooks/useAuth';
import { ToastProvider } from '@/components/ui/toast';
import SocketContext from '@/contexts/SocketContext';
import Providers from '@/app/providers/queryProvider';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ToastProvider>
        <SocketContext>
          <Providers>
            <main className='relative m-0'>
              {children}
            </main>
          </Providers>
        </SocketContext>
      </ToastProvider>
      <ToastContainer className={"z-[99999999999]"} position='bottom-right' />
    </AuthProvider>
  );
}
