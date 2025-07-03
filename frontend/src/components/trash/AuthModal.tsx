
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Mail, Phone } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmailAuthForm } from "../../frontend/src/components/auth/EmailAuthForm";
import { PhoneAuthForm } from "../../frontend/src/components/auth/PhoneAuthForm";
import { SocialAuthButtons } from "../../frontend/src/components/auth/SocialAuthButtons";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authMethod, setAuthMethod] = useState<"phone" | "email">("email");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b relative">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute left-4 top-4"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
          <DialogTitle className="text-center text-xl font-medium">
            {authMode === "login" ? "Log in" : "Sign up"}
          </DialogTitle>
          <DialogDescription className="text-center text-sm text-muted-foreground">
            {authMode === "login" 
              ? "Welcome back! Log in to your account" 
              : "Create a new account to get started"}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue={authMethod} className="w-full" onValueChange={(v) => setAuthMethod(v as any)}>
          <div className="px-6 pt-6">
            <TabsContent value="phone" className="mt-0">
              <PhoneAuthForm 
                authMode={authMode}
                onSuccess={onClose}
              />
            </TabsContent>

            <TabsContent value="email" className="mt-0">
              <EmailAuthForm 
                authMode={authMode}
                onSuccess={onClose}
                onModeSwitch={() => setAuthMode(authMode === "login" ? "register" : "login")}
              />
            </TabsContent>
          </div>

          <div className="px-6 py-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6">
            <TabsList className="grid grid-cols-1 h-auto p-0 bg-transparent gap-2">
              <Button 
                type="button" 
                variant="outline" 
                className="text-black justify-start py-6 px-5" 
                onClick={() => setAuthMethod("email")}
              >
                <Mail className="mr-2 h-5 w-5" />
                <span>Continue with email</span>
              </Button>
              
              <Button 
                type="button" 
                variant="outline" 
                className="text-black justify-start py-6 px-5" 
                onClick={() => setAuthMethod("phone")}
              >
                <Phone className="mr-2 h-5 w-5" />
                <span>Continue with phone</span>
              </Button>
              
              <SocialAuthButtons />
            </TabsList>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
