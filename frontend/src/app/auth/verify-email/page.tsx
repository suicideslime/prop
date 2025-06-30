'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/ui/icons';
import { authService } from '@/services/authService';

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setStatus('error');
      setError('Invalid verification link');
      return;
    }

    verifyEmail(token);
  }, [searchParams]);

  const verifyEmail = async (token: string) => {
    try {
      await authService.verifyEmail(token);
      setStatus('success');
    } catch (error) {
      console.error('Email verification error:', error);
      setStatus('error');
      setError('Failed to verify email. Please try again.');
    }
  };

  const handleResendVerification = async () => {
    try {
      await authService.resendVerificationEmail();
      setStatus('loading');
    } catch (error) {
      console.error('Resend verification error:', error);
      setError('Failed to resend verification email. Please try again.');
    }
  };

  if (status === 'loading') {
    return (
      <div className="container flex h-screen w-screen flex-col items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <Icons.spinner className="mx-auto h-8 w-8 animate-spin" />
          <h1 className="mt-4 text-2xl font-semibold">Verifying your email</h1>
          <p className="mt-2 text-muted-foreground">
            Please wait while we verify your email address...
          </p>
        </Card>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="container flex h-screen w-screen flex-col items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-green-100 p-2">
            <Icons.check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold">Email Verified!</h1>
          <p className="mt-2 text-muted-foreground">
            Your email has been successfully verified. You can now use all features of Propitious.
          </p>
          <Button
            className="mt-6"
            onClick={() => router.push('/')}
          >
            Continue to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-red-100 p-2">
          <Icons.x className="h-8 w-8 text-red-600" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">Verification Failed</h1>
        <p className="mt-2 text-muted-foreground">
          {error}
        </p>
        <div className="mt-6 space-y-4">
          <Button
            className="w-full"
            onClick={handleResendVerification}
          >
            Resend Verification Email
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push('/auth/login')}
          >
            Back to Login
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailForm />
    </Suspense>
  );
} 