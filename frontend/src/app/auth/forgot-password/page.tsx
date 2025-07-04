// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { Button } from '@/components/ui/';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Card } from '@/components/ui/card';
// import { Icons } from '@/components/ui/icons';
// import { authService } from '@/services/authService';

// // export default function ForgotPasswordPage() {
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError('');

//     try {
//       await authService.forgotPassword(email);
//       setStatus('success');
//     } catch (error) {
//       console.error('Forgot password error:', error);
//       setStatus('error');
//       setError('Failed to send reset email. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (status === 'success') {
//     return (
//       <div className="container flex h-screen w-screen flex-col items-center justify-center">
//         <Card className="w-full max-w-md p-8 text-center">
//           <div className="mx-auto h-12 w-12 rounded-full bg-green-100 p-2">
//             <Icons.check className="h-8 w-8 text-green-600" />
//           </div>
//           <h1 className="mt-4 text-2xl font-semibold">Check your email</h1>
//           <p className="mt-2 text-muted-foreground">
//             We've sent you a password reset link. Please check your email.
//           </p>
//           <Button
//             className="mt-6"
//             onClick={() => setStatus('idle')}
//           >
//             Back to Login
//           </Button>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="container flex h-screen w-screen flex-col items-center justify-center">
//       <Card className="w-full max-w-md p-8">
//         <div className="flex flex-col space-y-2 text-center mb-8">
//           <h1 className="text-2xl font-semibold tracking-tight">
//             Forgot your password?
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             Enter your email address and we'll send you a link to reset your password.
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="email">Email</Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="name@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               disabled={isLoading}
//               required
//             />
//           </div>

//           {error && (
//             <p className="text-sm text-red-500">{error}</p>
//           )}

//           <Button
//             type="submit"
//             className="w-full"
//             disabled={isLoading}
//           >
//             {isLoading && (
//               <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
//             )}
//             Send Reset Link
//           </Button>
//         </form>

//         <p className="mt-4 text-center text-sm text-muted-foreground">
//           Remember your password?{' '}
//           <Link
//             href="/login"
//             className="text-primary hover:underline"
//           >
//             Sign in
//           </Link>
//         </p>
//       </Card>
//     </div>
//   );
// } 

export default function ForgotPasswordPlaceholder() {
  return <div>Forgot Password page under construction.</div>;
} 