
import { Button } from "@/components/ui/button";
import { Facebook, Apple } from "lucide-react";

interface SocialAuthButtonsProps {
  className?: string;
}

export const SocialAuthButtons = ({ className = "" }: SocialAuthButtonsProps) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <Button type="button" variant="outline" className="text-black justify-start py-6 px-5 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#4285F4" />
          <path d="M12 6.3c1.97 0 3.7 1.32 4.28 3.17H16c-.28-1.17-1.13-2.1-2.28-2.5v1.33h-.5V7c-4.38.5-4.38 7.5 0 8v-1h.5v1.33c1.15-.4 2-1.33 2.28-2.5h.28c-.58 1.85-2.31 3.17-4.28 3.17-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5z" fill="#34A853" />
          <path d="M15.5 11.5c0 2.48-2.02 4.5-4.5 4.5-.32 0-.64-.04-.94-.1.42-.41.71-.97.79-1.6h.65c-.1.48-.35.9-.7 1.22.06 0 .13.01.2.01 1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5c-.07 0-.14.01-.2.01.35.32.6.74.7 1.22h-.65c-.08-.63-.37-1.19-.79-1.6.3-.06.62-.1.94-.1 2.48 0 4.5 2.02 4.5 4.5z" fill="#FBBC05" />
          <path d="M8.5 11.5c0-1.93 1.57-3.5 3.5-3.5.07 0 .14.01.2.01-.35.32-.6.74-.7 1.22h.65c.08-.63.37-1.19.79-1.6-.3-.06-.62-.1-.94-.1-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5c.32 0 .64-.04.94-.1-.42-.41-.71-.97-.79-1.6h-.65c.1.48.35.9.7 1.22-.06 0-.13.01-.2.01-1.93 0-3.5-1.57-3.5-3.5z" fill="#EA4335" />
        </svg>
        <span>Continue with Google</span>
      </Button>
      
      <Button type="button" variant="outline" className="text-black justify-start py-6 px-5 w-full">
        <Apple className="mr-2 h-5 w-5" />
        <span>Continue with Apple</span>
      </Button>
      
      <Button type="button" variant="outline" className="text-black justify-start py-6 px-5 w-full">
        <Facebook className="mr-2 h-5 w-5 text-blue-600" />
        <span>Continue with Facebook</span>
      </Button>
    </div>
  );
};
